import Replicate from "replicate";

const token = process.env.REPLICATE_API_TOKEN;

// Only instantiate if API token is provided, otherwise we'll run in mock fallback mode
export const replicate = token && token !== "your_replicate_token_here"
  ? new Replicate({ auth: token })
  : null;
