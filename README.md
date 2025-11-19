# AI Image Generator

A Flutter/Dart application that generates AI images using OpenAI's DALL-E API.

## Features

- 🎨 Generate images from text prompts
- 🖼️ Clean and intuitive UI
- ⚡ Fast image generation
- 🔒 Secure API key management

## Setup Instructions

### Prerequisites
- Flutter SDK (3.0.0 or higher)
- Dart SDK
- OpenAI API key (get one from https://platform.openai.com/api-keys)

### Installation

1. **Install Flutter dependencies:**
   ```bash
   flutter pub get
   ```

2. **Configure API Key:**
   - Open the `.env` file
   - Replace `your_openai_api_key_here` with your actual OpenAI API key:
     ```
     OPENAI_API_KEY=sk-proj-...your-key-here...
     ```

3. **Run the app:**
   ```bash
   flutter run
   ```

## Project Structure

```
lib/
├── main.dart                    # App entry point
├── screens/
│   └── image_generator_screen.dart  # Main UI screen
└── services/
    └── image_service.dart       # API integration
```

## Usage

1. Enter a descriptive prompt in the text field (e.g., "A serene sunset over mountains")
2. Click "Generate Image"
3. Wait for the AI to generate your image
4. The generated image will be displayed below

## API Options

The app currently uses OpenAI's DALL-E 3. You can switch to other providers like:
- Stability AI (Stable Diffusion)
- Midjourney API
- Replicate

See comments in `lib/services/image_service.dart` for alternative implementations.

## Notes

- Keep your API key secure and never commit it to version control
- API calls may incur costs based on your provider's pricing
- Image generation typically takes 5-15 seconds
