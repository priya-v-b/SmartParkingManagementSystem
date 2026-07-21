package com.example.park.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.example.park.entity.Slot;
import com.example.park.repository.SlotRepository;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner loadSlots(SlotRepository slotRepository) {

        return args -> {

            if(slotRepository.count() == 0) {

                for(int i = 1; i <= 20; i++) {

                    Slot slot = new Slot();

                    slot.setSlotNumber("A" + i);

                    slotRepository.save(slot);
                }

                System.out.println("✅ 20 Parking Slots Created");
            }
        };
    }
}