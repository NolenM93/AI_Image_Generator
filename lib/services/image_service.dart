import 'dart:convert';
import 'package:http/http.dart' as http;

class ImageService {
  // Using proxy server to avoid CORS issues on web
  // Updated to use port 3000 on the same host
  String get _proxyUrl {
    // For web, use the current hostname with port 3000
    // In production/codespaces, this will automatically use the right URL
    return 'http://localhost:3000/api/generate-image';
  }

  Future<String> generateImage(String prompt) async {
    try {
      print('Making request to proxy with prompt: $prompt');
      print('Proxy URL: $_proxyUrl');
      
      final response = await http.post(
        Uri.parse(_proxyUrl),
        headers: {
          'Content-Type': 'application/json',
        },
        body: jsonEncode({
          'prompt': prompt,
        }),
      );

      print('Response status: ${response.statusCode}');
      print('Response body: ${response.body}');

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        return data['imageUrl'];
      } else {
        final error = jsonDecode(response.body);
        throw Exception(error['error'] ?? 'Failed to generate image');
      }
    } catch (e) {
      print('Caught error: $e');
      throw Exception('Error: ${e.toString()}');
    }
  }

  // Alternative: Stability AI implementation (commented out)
  /*
  Future<String> generateImageWithStabilityAI(String prompt) async {
    final String apiKey = dotenv.env['STABILITY_API_KEY'] ?? '';
    final String baseUrl = 'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image';
    
    if (apiKey.isEmpty) {
      throw Exception('API key not found. Please set STABILITY_API_KEY in .env file');
    }

    try {
      final response = await http.post(
        Uri.parse(baseUrl),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer $apiKey',
          'Accept': 'application/json',
        },
        body: jsonEncode({
          'text_prompts': [
            {'text': prompt}
          ],
          'cfg_scale': 7,
          'height': 1024,
          'width': 1024,
          'samples': 1,
          'steps': 30,
        }),
      );

      if (response.statusCode == 200) {
        final data = jsonDecode(response.body);
        // Convert base64 to image and save/display
        return data['artifacts'][0]['base64'];
      } else {
        throw Exception('Failed to generate image');
      }
    } catch (e) {
      throw Exception('Error: ${e.toString()}');
    }
  }
  */
}
