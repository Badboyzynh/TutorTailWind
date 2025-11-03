import * as Clipboard from 'expo-clipboard';

export const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await Clipboard.setStringAsync(text);
    return true;
  } catch (error) {
    console.error('Erro ao copiar para clipboard:', error);
    return false;
  }
};

export const getClipboardContent = async (): Promise<string> => {
  try {
    const content = await Clipboard.getStringAsync();
    return content;
  } catch (error) {
    console.error('Erro ao ler clipboard:', error);
    return '';
  }
};