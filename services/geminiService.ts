

import { Chat } from '../types';

export const getOrCreateChat = (_systemInstruction: string): Chat => {
    // In this mock version, we don't need to maintain a chat instance.
    // We return a placeholder object to satisfy the component's type requirements.
    return {};
};

export const sendMessageToAI = async (
    _chat: Chat,
    message: string
): Promise<string> => {
    // Simulate an AI "thinking" delay
    await new Promise(resolve => setTimeout(resolve, 1200));

    // Return a creative, canned response that explains this is a demo.
    const mockResponse = `### A Glimpse into the Loom of Stories...

Thank you for your prompt: "*${message}*"

In a fully powered session, I would now be weaving a detailed narrative for you. Imagine paragraphs flowing onto the page, describing...

*   ...the scent of ozone after a sci-fi teleportation jump.
*   ...the chilling silence of a haunted forest, broken only by a snapping twig.
*   ...the palpable tension in the air as two star-crossed lovers meet in secret.

This is a live demonstration of the **Story Weaver AI** interface. The connection to the generative model is currently disabled for this showcase.

To experience the full power of collaborative storytelling, see the project's documentation on how to connect an API key. For now, feel free to explore the interface and imagine the tales we could tell!`;

    return mockResponse;
};
