package com.example.demo;

import java.util.List;

public class Image {
    private Long id;
    private String title;
    private String url;
    private List<String> tags;
    private int likes;
    private String dateAdded;

    public Image(Long id, String title, String url, List<String> tags, String dateAdded) {
        this.id = id;
        this.title = title;
        this.url = url;
        this.tags = tags;
        this.likes = 0;
        this.dateAdded = dateAdded;
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getUrl() { return url; }
    public List<String> getTags() { return tags; }
    public int getLikes() { return likes; }
    public String getDateAdded() { return dateAdded; }

    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setUrl(String url) { this.url = url; }
    public void setTags(List<String> tags) { this.tags = tags; }
    public void setLikes(int likes) { this.likes = likes; }
    public void setDateAdded(String dateAdded) { this.dateAdded = dateAdded; }

    public void addLike() { this.likes++; }
}
