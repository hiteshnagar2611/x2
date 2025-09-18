// Fix: Implement the API service using Gemini to fetch cybersecurity data.
import { GoogleGenAI, Type } from "@google/genai";
import { CyberAttack, Malware, NewsArticle, Vulnerability, ThreatMapData } from '../types';

// Initialize the Google GenAI client
// API key is handled by the environment variable `process.env.API_KEY`
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Fetches recent cyberattacks and cybersecurity news articles using the Gemini API.
 */
export const fetchCyberNewsAndAttacks = async (): Promise<{ attacks: CyberAttack[], articles: NewsArticle[] }> => {
  const prompt = "Provide a list of 5 recent cyberattacks and 5 recent cybersecurity news articles. For attacks, include the target, type of attack, a brief summary, and date. For news, provide a headline, a brief summary, and a source URL.";

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      attacks: {
        type: Type.ARRAY,
        description: "List of recent cyberattacks.",
        items: {
          type: Type.OBJECT,
          properties: {
            target: { type: Type.STRING, description: "The target of the attack." },
            attack_type: { type: Type.STRING, description: "The type of cyberattack (e.g., Ransomware, DDoS)." },
            summary: { type: Type.STRING, description: "A brief summary of the attack." },
            date: { type: Type.STRING, description: "The approximate date of the attack (e.g., 'YYYY-MM-DD')." },
          },
          required: ["target", "attack_type", "summary", "date"],
        },
      },
      articles: {
        type: Type.ARRAY,
        description: "List of recent cybersecurity news articles.",
        items: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING, description: "The headline of the news article." },
            summary: { type: Type.STRING, description: "A brief summary of the news article." },
            url: { type: Type.STRING, description: "The URL to the full article." },
          },
          required: ["headline", "summary", "url"],
        },
      },
    },
    required: ["attacks", "articles"],
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema,
      },
    });

    const data = JSON.parse(response.text);
    return data;
  } catch (error) {
    console.error("Error fetching cyber news and attacks:", error);
    throw new Error("Failed to fetch data from Gemini API for news and attacks.");
  }
};

/**
 * Fetches information about emerging malware threats using the Gemini API.
 */
export const fetchMalwareInfo = async (): Promise<Malware[]> => {
    const prompt = "List 5 emerging or recently active malware threats. For each, provide its name, type (e.g., Trojan, Spyware, Ransomware), and a brief description of its function or impact.";

    const responseSchema = {
        type: Type.ARRAY,
        description: "List of emerging malware threats.",
        items: {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING, description: "The name of the malware." },
                type: { type: Type.STRING, description: "The type of malware." },
                description: { type: Type.STRING, description: "A brief description of the malware." },
            },
            required: ["name", "type", "description"],
        },
    };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema,
            },
        });

        const data = JSON.parse(response.text);
        return data;
    } catch (error) {
        console.error("Error fetching malware info:", error);
        throw new Error("Failed to fetch data from Gemini API for malware.");
    }
};

/**
 * Fetches recent critical software vulnerabilities (CVEs) using the Gemini API.
 */
export const fetchVulnerabilities = async (): Promise<Vulnerability[]> => {
    const prompt = "List 5 recent critical or high-severity software vulnerabilities (CVEs). Provide the CVE ID, a short description, its severity level (e.g., CRITICAL, HIGH), its CVSS score if available, and a URL for more details.";

    const responseSchema = {
        type: Type.ARRAY,
        description: "List of recent software vulnerabilities (CVEs).",
        items: {
            type: Type.OBJECT,
            properties: {
                id: { type: Type.STRING, description: "The CVE identifier (e.g., CVE-2023-12345)." },
                description: { type: Type.STRING, description: "A brief description of the vulnerability." },
                severity: { type: Type.STRING, description: "The severity level (e.g., CRITICAL, HIGH, MEDIUM)." },
                score: { type: Type.NUMBER, description: "The CVSS score (e.g., 9.8)." },
                url: { type: Type.STRING, description: "A URL to the official CVE entry or advisory." },
            },
            required: ["id", "description", "severity", "url"],
        },
    };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema,
            },
        });
        
        let data: Vulnerability[] = JSON.parse(response.text);
        
        // Ensure score is either a number or null to match the type definition.
        data = data.map((v: Vulnerability) => ({ ...v, score: v.score !== undefined && v.score !== null ? v.score : null }));
        return data;

    } catch (error) {
        console.error("Error fetching vulnerabilities:", error);
        throw new Error("Failed to fetch data from Gemini API for vulnerabilities.");
    }
};

/**
 * Fetches geographic data for recent cyberattacks to display on a world map.
 */
export const fetchThreatMapData = async (): Promise<ThreatMapData[]> => {
    const prompt = "Generate a list of 10 recent international cyberattacks. For each attack, provide a source country with its latitude and longitude, a target country with its latitude and longitude, and the type of attack.";
    
    const responseSchema = {
        type: Type.ARRAY,
        description: "List of geo-tagged cyberattacks.",
        items: {
            type: Type.OBJECT,
            properties: {
                source: {
                    type: Type.OBJECT,
                    properties: {
                        country: { type: Type.STRING },
                        latitude: { type: Type.NUMBER },
                        longitude: { type: Type.NUMBER },
                    },
                    required: ["country", "latitude", "longitude"],
                },
                target: {
                    type: Type.OBJECT,
                    properties: {
                        country: { type: Type.STRING },
                        latitude: { type: Type.NUMBER },
                        longitude: { type: Type.NUMBER },
                    },
                     required: ["country", "latitude", "longitude"],
                },
                attackType: { type: Type.STRING },
            },
            required: ["source", "target", "attackType"],
        },
    };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema,
            },
        });
        
        const data = JSON.parse(response.text);
        return data;
    } catch (error) {
        console.error("Error fetching threat map data:", error);
        throw new Error("Failed to fetch data from Gemini API for the threat map.");
    }
};