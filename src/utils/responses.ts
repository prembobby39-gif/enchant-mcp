/**
 * Response helpers for MCP tool handlers.
 * Returns types compatible with the MCP SDK's CallToolResult.
 */

type TextContent = { type: 'text'; text: string };
type ImageContent = { type: 'image'; data: string; mimeType: string };
type ContentItem = TextContent | ImageContent;

export type ToolResult = {
  content: ContentItem[];
  isError?: boolean;
  [key: string]: unknown;
};

export function createTextResponse(payload: unknown): ToolResult {
  return {
    content: [{
      type: 'text',
      text: typeof payload === 'string' ? payload : JSON.stringify(payload, null, 2),
    }],
  };
}

export function createImageResponse(base64Data: string, mimeType = 'image/png'): ToolResult {
  return {
    content: [{
      type: 'image',
      data: base64Data,
      mimeType,
    }],
  };
}

export function createMixedResponse(
  textPayload: unknown,
  images: Array<{ data: string; mimeType?: string }>,
): ToolResult {
  return {
    content: [
      ...images.map((img): ImageContent => ({
        type: 'image',
        data: img.data,
        mimeType: img.mimeType ?? 'image/png',
      })),
      {
        type: 'text',
        text: typeof textPayload === 'string' ? textPayload : JSON.stringify(textPayload, null, 2),
      },
    ],
  };
}

export function createErrorResponse(message: string, error?: unknown): ToolResult {
  const errorDetail = error instanceof Error ? `: ${error.message}` : '';
  return {
    content: [{
      type: 'text',
      text: `${message}${errorDetail}`,
    }],
    isError: true,
  };
}
