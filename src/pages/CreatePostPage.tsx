import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { Input, Textarea } from '../components/common/Input';
import { CreatePostInput } from '../types';

export const CreatePostPage: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CreatePostInput>({
    title: '',
    content: '',
    images: [],
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [imageInput, setImageInput] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const handleAddImage = () => {
    if (imageInput.trim() && imageUrls.length < 5) {
      const newImages = [...imageUrls, imageInput.trim()];
      setImageUrls(newImages);
      setFormData({ ...formData, images: newImages });
      setImageInput('');
    }
  };

  const handleRemoveImage = (index: number) => {
    const newImages = imageUrls.filter((_, i) => i !== index);
    setImageUrls(newImages);
    setFormData({ ...formData, images: newImages });
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        const newTags = [...formData.tags, tagInput.trim()];
        setFormData({ ...formData, tags: newTags });
        setTagInput('');
      }
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter(tag => tag !== tagToRemove),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Creating post:', formData);
    alert('Post created successfully! (Demo mode - not actually saved)');
    navigate('/');
  };

  const isValid = formData.title.trim() && formData.content.trim() && formData.images.length > 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-card p-6 md:p-8">
        <h1 className="text-3xl font-bold text-neutral-900 mb-6">Create New Post</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Images (Required)
            </label>
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input
                  value={imageInput}
                  onChange={(e) => setImageInput(e.target.value)}
                  placeholder="Enter image URL (e.g., https://example.com/image.jpg)"
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddImage())}
                />
                <Button
                  type="button"
                  onClick={handleAddImage}
                  disabled={!imageInput.trim() || imageUrls.length >= 5}
                >
                  Add
                </Button>
              </div>

              {imageUrls.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {imageUrls.map((url, index) => (
                    <div key={index} className="relative group aspect-square rounded-lg overflow-hidden bg-neutral-100">
                      <img src={url} alt={`Upload ${index + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                      {index === 0 && (
                        <div className="absolute bottom-2 left-2 bg-primary-500 text-white text-xs px-2 py-1 rounded">
                          Cover
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              <p className="text-sm text-neutral-500">
                Add 1-5 images. First image will be the cover. Use Unsplash URLs for demo.
              </p>
            </div>
          </div>

          <Input
            label="Title (Required)"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Give your post a catchy title..."
            maxLength={100}
            required
          />

          <Textarea
            label="Content (Required)"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            placeholder="Share your story, tips, or experience..."
            rows={8}
            required
          />

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Tags
            </label>
            <Input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleAddTag}
              placeholder="Add tags (press Enter after each tag)"
              helperText="e.g., Travel, Food, Productivity"
            />
            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {formData.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-primary-800"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-4 border-t border-neutral-200">
            <Button type="submit" disabled={!isValid} className="flex-1">
              Publish Post
            </Button>
            <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
              Cancel
            </Button>
          </div>
        </form>
      </div>

      <div className="mt-6 bg-primary-50 border border-primary-200 rounded-lg p-4 text-sm text-primary-700">
        <strong>Demo Mode:</strong> Use image URLs from Unsplash or similar services. Example:
        <code className="block mt-2 bg-white px-2 py-1 rounded">
          https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800
        </code>
      </div>
    </div>
  );
};
