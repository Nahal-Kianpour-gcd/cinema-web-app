import fs from 'fs';
import path from 'path';
// API handler for handling GET requests to fetch appliance inventory
export default function handler(req, res) {
  if (req.method === 'GET') {
    // Define the path to the inventory JSON file
    const filePath = path.join(process.cwd(), 'data', 'inventory.json');

    try {
          // Read the contents of the JSON file
      const fileContents = fs.readFileSync(filePath, 'utf8');
      // Parse the JSON data into a JavaScript object
      const inventory = JSON.parse(fileContents);
      // Return the inventory data as a JSON response
      return res.status(200).json({ inventory });
    } catch (err) {
      // Log the error for debugging and return an error response
      console.error('Failed to read inventory file:', err);
      return res.status(500).json({ message: 'Could not read inventory data.' });
    }
  }
// If the request method is not GET, return a 405 Method Not Allowed error
  res.setHeader('Allow', ['GET']);
  return res.status(405).end(`Method ${req.method} Not Allowed`);
}
