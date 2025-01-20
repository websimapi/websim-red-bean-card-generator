export async function getPokemonDescription() {
  try {
    const response = await fetch('/api/ai_completion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        prompt: `Generate a creative description for a unique Red Bean variant. The name should be one of the following forms:
        - aredbeAn
        - aredbePepeBean
        - aredbeAnBrightBean
        - aredbeAnDetective
        - aredbeAnRockstar
        - aredbeAnJam
        - aredbeAnPat
        etc.

        Include its type (based on its variant), mood, and a brief humorous description of its appearance and personality.

        interface Response {
          name: string;  // One of the predefined forms
          description: string;
          type: string;  // The bean variant (Classic, Pepe, Bright, Detective, etc.)
          mood: string;
          variant: string;
        }

        Example response (generate something different):
        {
          "name": "aredbeAnDetective",
          "description": "A sleuth-savvy red bean wearing a tiny deerstalker cap and holding a miniature magnifying glass. Known for solving the Case of the Missing Coffee Bean.",
          "type": "Detective",
          "mood": "Investigative",
          "variant": "Original Detective Bean"
        }`,
        data: ""
      }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching Red Bean description:', error);
    return {
      name: 'Error',
      description: 'Failed to generate Red Bean description',
      type: 'Classic',
      mood: 'Unknown',
      variant: 'Unknown'
    };
  }
}

export async function generatePokemonImage(description) {
  try {
    const response = await fetch('/api/ai_completion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        prompt: `Generate a unique image URL for a Red Bean character based on this description: "${description}". The image should feature a red bean as the main character with the described accessories and expressions. Return a URL to an image that matches the description.

        interface Response {
          imageUrl: string;
        }

        Example response (generate something different):
        {
          "imageUrl": "https://example.com/redbean-image.jpg"
        }`,
        data: description
      }),
    });
    const data = await response.json();
    return data.imageUrl;
  } catch (error) {
    console.error('Error generating Red Bean image:', error);
    return null;
  }
}