package in.backend.foodapp.service;

import in.backend.foodapp.io.FoodRequest;
import in.backend.foodapp.io.FoodResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface FoodService {

    String uploadFile(MultipartFile file);

    FoodResponse addFood(FoodRequest request, MultipartFile file);

    List<FoodResponse> readFoods();

    FoodResponse readFood(long id);

    boolean deleteFile(String filename);

    void deleteFood(long id);
}

