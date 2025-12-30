import type { AnalysisResult, Profile, RecommendationResult, DailyTotals, HealthRiskAssessment } from '../types';

/**
 * A wrapper for making POST requests to the backend API.
 * This function makes real HTTP requests, suitable for a deployed environment.
 * @param endpoint The API endpoint to call (e.g., 'analyze').
 * @param body The request body to send.
 * @returns The JSON response from the API.
 */
async function post<T>(endpoint: string, body: object): Promise<T> {
    const response = await fetch(`/api/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
        throw new Error(errorData.message || `API request to /api/${endpoint} failed`);
    }

    return response.json();
}

export const analyzeFoodImage = async (base64Image: string): Promise<AnalysisResult> => {
    return post<AnalysisResult>('analyze', { base64Image });
};

export const generateRecommendations = async (profile: Profile): Promise<RecommendationResult> => {
    return post<RecommendationResult>('recommendations', { profile });
};

export const generateHealthRiskAssessment = async (profile: Profile, averageIntake: DailyTotals): Promise<HealthRiskAssessment> => {
    return post<HealthRiskAssessment>('health-risk', { profile, averageIntake });
};
