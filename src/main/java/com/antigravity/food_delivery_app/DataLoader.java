package com.antigravity.food_delivery_app;

import com.antigravity.food_delivery_app.model.FoodItem;
import com.antigravity.food_delivery_app.repository.FoodItemRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Component
public class DataLoader implements CommandLineRunner {

    private final FoodItemRepository repository;

    public DataLoader(FoodItemRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (repository.count() == 0) {
            List<FoodItem> items = new ArrayList<>();
            Random random = new Random();

            String[] categories = {"Pizza", "Burger", "Sushi", "Salad", "Dessert", "Beverage", "Pasta", "Indian", "Mexican", "Asian"};
            String[] adjectives = {"Spicy", "Sweet", "Savory", "Classic", "Deluxe", "Vegan", "Cheesy", "Crunchy", "Smoky", "Tangy", "Grilled", "Fresh", "Zesty", "Creamy", "Rich"};
            String[] bases = {"Supreme", "Special", "Feast", "Delight", "Madness", "Surprise", "Bowl", "Plate", "Platter", "Combo"};
            String[] indianDishes = {"Chicken Biryani", "Butter Chicken", "Paneer Tikka Masala", "Masala Dosa", "Chole Bhature", "Palak Paneer", "Dal Makhani", "Samosa Chaat", "Tandoori Chicken", "Rogan Josh"};

            for (int i = 0; i < 550; i++) {
                String category = categories[random.nextInt(categories.length)];
                String name = "";
                
                if (category.equals("Indian") && random.nextBoolean()) {
                    // Use authentic Indian dish names 50% of the time for Indian category
                    name = indianDishes[random.nextInt(indianDishes.length)];
                } else {
                    String adjective = adjectives[random.nextInt(adjectives.length)];
                    String base = bases[random.nextInt(bases.length)];
                    name = adjective + " " + category + " " + base;
                }
                
                // INR Prices from ₹100 to ₹800
                double price = 100.0 + (random.nextDouble() * 700.0);
                price = Math.round(price);
                
                String description = "Experience the best " + name.toLowerCase() + " crafted with fresh ingredients and love. Perfect for any craving.";
                
                // Using loremflickr for food images based on category
                String imageUrl = "https://loremflickr.com/400/300/" + category.toLowerCase() + ",food?random=" + i;

                FoodItem item = new FoodItem(name, category, price, description, imageUrl);
                items.add(item);
            }
            repository.saveAll(items);
            System.out.println("Inserted " + items.size() + " food items into the database.");
        }
    }
}
