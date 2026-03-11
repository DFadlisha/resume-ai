import * as mammoth from "mammoth";

/**
 * Extract plain text from a DOCX ArrayBuffer
 * @param {ArrayBuffer} arrayBuffer
 * @returns {Promise<string>}
 */
export const extractDocxText = async (arrayBuffer) => {
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value.trim();
};
