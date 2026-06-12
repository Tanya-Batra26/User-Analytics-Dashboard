// retry.js

export async function fetchWithRetry(url, retries = 3) {

    for (let i = 0; i < retries; i++) {

        try {

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("API Request Failed");
            }

            return await response.json();

        } catch (error) {

            console.log(`Retry Attempt ${i + 1}`);

            if (i === retries - 1) {
                throw error;
            }
        }
    }
}