package in.backend.foodapp.repository;

import in.backend.foodapp.entity.FoodEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FoodRespository extends JpaRepository<FoodEntity, Long> {
}
