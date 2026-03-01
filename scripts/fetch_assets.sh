#!/bin/bash
source /home/wanghsinche/Desktop/plusE-fin-video/scripts/env_loader.sh

fetch_unsplash() {
  local query="$1"
  local output="$2"
  echo "Fetching Unsplash for: $query"
  local res=$(curl -s "https://api.unsplash.com/search/photos?query=$(echo $query | sed 's/ /%20/g')&per_page=1&orientation=landscape" -H "Authorization: Client-ID $UNSPLASH_ACCESS_KEY")
  local url=$(echo $res | jq -r '.results[0].urls.regular')
  if [ "$url" != "null" ]; then
    curl -s "$url" -o "$output"
    echo "Saved to $output"
  else
    echo "Failed to fetch Unsplash for $query"
  fi
}

fetch_pixabay() {
  local query="$1"
  local output="$2"
  echo "Fetching Pixabay for: $query"
  local res=$(curl -s "https://pixabay.com/api/?key=$PIXABAY_API_KEY&q=$(echo $query | sed 's/ /%20/g')&image_type=vector&min_width=1920&min_height=1080")
  local url=$(echo $res | jq -r '.hits[0].largeImageURL')
  if [ "$url" = "null" ]; then
    # Try illustration if vector fails
    res=$(curl -s "https://pixabay.com/api/?key=$PIXABAY_API_KEY&q=$(echo $query | sed 's/ /%20/g')&image_type=illustration&min_width=1920&min_height=1080")
    url=$(echo $res | jq -r '.hits[0].largeImageURL')
  fi
  if [ "$url" != "null" ]; then
    curl -s "$url" -o "$output"
    echo "Saved to $output"
  else
    echo "Failed to fetch Pixabay for $query"
  fi
}

# Scene 1
fetch_unsplash "futuristic financial terminal background" "public/bg/scene1.jpg"
fetch_pixabay "glowing green arrow up vector" "public/assets/scene1.png"

# Scene 2
fetch_unsplash "abstract global network connection background" "public/bg/scene2.jpg"
fetch_pixabay "e-commerce shopping cart digital vector" "public/assets/scene2.png"

# Scene 3
fetch_unsplash "cyberpunk data center server room" "public/bg/scene3.jpg"
fetch_pixabay "blue glowing neural network vector" "public/assets/scene3.png"

# Scene 4
fetch_unsplash "abstract blue technology grid" "public/bg/scene4.jpg"
fetch_pixabay "3d financial growth chart vector" "public/assets/scene4.png"

# Scene 5
fetch_unsplash "modern high tech office glass reflection" "public/bg/scene5.jpg"
fetch_pixabay "holographic investment badge vector" "public/assets/scene5.png"
