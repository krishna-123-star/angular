import { Component } from '@angular/core';

@Component({
  selector: 'app-image-gallery',
  standalone: false,
  templateUrl: './image-gallery.html',
  styleUrl: './image-gallery.css'
})
export class ImageGallery {
  images = [
    { url: 'https://picsum.photos/400/300?random=1', thumbnail: 'https://picsum.photos/80/80?random=1' },
    { url: 'https://picsum.photos/400/300?random=2', thumbnail: 'https://picsum.photos/80/80?random=2' }, 
  ];
  // Current selection
  currentIndex = 0;
  selectImage(index: number): void {
    this.currentIndex = index;
  }

  getImageClass(index: number): string {
    return index === this.currentIndex ? 'selected' : '';
  }

   addRandomImage(): void {
    const randomId = Math.floor(Math.random() * 1000);
    const newImage = {
      url: `https://picsum.photos/400/300?random=${randomId}`,
      thumbnail: `https://picsum.photos/80/80?random=${randomId}`,
      
    };
    this.images.push(newImage);
  }
}
