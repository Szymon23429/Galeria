package com.example.demo;

import com.example.demo.Post;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private List<Post> posts = new ArrayList<>();

    public PostController() {
        // przykładowe posty
        posts.add(new Post(1L, "Anna", "Hej, to mój pierwszy post!"));
        posts.add(new Post(2L, "Jan", "Super, że tu jestem 😎"));
    }

    @GetMapping
    public List<Post> getPosts() {
        return posts;
    }

    @PostMapping
    public Post addPost(@RequestBody Post post) {
        post.setId((long) (posts.size() + 1));
        posts.add(post);
        return post;
    }
}
