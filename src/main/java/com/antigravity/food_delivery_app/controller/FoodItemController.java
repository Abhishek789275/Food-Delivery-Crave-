package com.antigravity.food_delivery_app.controller;

import com.antigravity.food_delivery_app.model.FoodItem;
import com.antigravity.food_delivery_app.repository.FoodItemRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "*")
public class FoodItemController {
    
    private final FoodItemRepository repository;
    
    public FoodItemController(FoodItemRepository repository) {
        this.repository = repository;
    }
    
    @GetMapping
    public List<FoodItem> getAllFoods(@RequestParam(required = false) String search, 
                                      @RequestParam(required = false) String category) {
        if (search != null && !search.isEmpty()) {
            return repository.findByNameContainingIgnoreCase(search);
        }
        if (category != null && !category.isEmpty() && !category.equals("All")) {
            return repository.findByCategory(category);
        }
        return repository.findAll();
    }
    
    @GetMapping("/categories")
    public List<String> getCategories() {
        return repository.findAll().stream()
                .map(FoodItem::getCategory)
                .distinct()
                .toList();
    }
}
