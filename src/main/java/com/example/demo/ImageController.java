package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/images")
public class ImageController {

    private List<Image> images = new ArrayList<>();

    public ImageController() {
        images.add(new Image(1L, "Kot", "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?crop=entropy&cs=tinysrgb&fit=crop&h=300&w=400",
                List.of("zwierzę","kot"), "2025-10-18"));
        images.add(new Image(2L, "Pies", "https://placedog.net/400/300",
                List.of("zwierzę","pies"), "2025-10-17"));
        images.add(new Image(3L, "Krajobraz", "https://picsum.photos/400/300",
                List.of("krajobraz","przyroda"), "2025-10-16"));
        images.add(new Image(4L, "Miasto", "https://picsum.photos/400/301",
                List.of("miasto","architektura"), "2025-10-15"));
        images.add(new Image(5L, "Plaża", "https://picsum.photos/401/300",
                List.of("krajobraz","morze"), "2025-10-14"));
        images.add(new Image(6L, "Góry", "https://picsum.photos/402/300",
                List.of("krajobraz","góry"), "2025-10-13"));
    }

    @GetMapping
    public List<Image> getImages(@RequestParam(required = false) String tag) {
        if (tag == null || tag.isEmpty()) return images;
        List<Image> filtered = new ArrayList<>();
        for (Image img : images) {
            if (img.getTags().contains(tag.toLowerCase())) filtered.add(img);
        }
        return filtered;
    }

    @PostMapping("/{id}/like")
    public Image likeImage(@PathVariable Long id) {
        for (Image img : images) {
            if (img.getId().equals(id)) {
                img.addLike();
                return img;
            }
        }
        return null;
    }
    @PutMapping("/{id}/tags")
    public Image addTags(@PathVariable Long id, @RequestBody List<String> newTags) {
        for (Image img : images) {
            if (img.getId().equals(id)) {
                // Dodajemy nowe tagi bez duplikatów
                Set<String> tagSet = new HashSet<>(img.getTags());
                tagSet.addAll(newTags);
                img.setTags(new ArrayList<>(tagSet));
                return img;
            }
        }
        return null;
    }
}
