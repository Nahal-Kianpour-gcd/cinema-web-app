    import fs from 'fs';
    import path from 'path';

        let inventory = []; // In-memory array for storing appliances

        export default function register(req, res) {
            if (req.method !== 'POST') {
                res.setHeader('Allow', ['POST']);
                return res.status(405).end(`Method ${req.method} Not Allowed`);
            }

            const {
                eircode,
                applianceType,
                brand,
                modelNumber,
                serialNumber,
                purchaseDate,
                warrantyDate,
            } = req.body;

            // Validation

            //  Validating Dublin Eircode
            const eircodeRegex = /^D[0-9]{1,2}[A-Z0-9]{4}$/i;
            if (!eircodeRegex.test(eircode)) {
                return res.status(400).json({ message: 'Invalid Dublin Eircode format.' });
            }

            //  Validating Appliance Type
            const allowedTypes = ['Refrigerator', 'Washing Machine', 'Microwave', 'Dishwasher'];
            if (!allowedTypes.includes(applianceType)) {
                return res.status(400).json({ message: 'Invalid appliance type selected.' });
            }

            //  Validating Brand (non-empty text)
            if (!brand || typeof brand !== 'string' || brand.trim().length < 2) {
                return res.status(400).json({ message: 'Brand must be at least 2 characters long.' });
            }

            //  Validating Model Number
            const modelRegex = /^[A-Z0-9-]{3,}$/i;
            if (!modelRegex.test(modelNumber)) {
                return res.status(400).json({ message: 'Model number format is invalid.' });
            }

            //  Validating Serial Number
            const serialRegex = /^[A-Z0-9]{6,}$/i;
            if (!serialRegex.test(serialNumber)) {
                return res.status(400).json({ message: 'Serial number must be at least 6 alphanumeric characters.' });
            }

            //  Validating Dates
            const purchase = new Date(purchaseDate);
            const warranty = new Date(warrantyDate);

            if (isNaN(purchase.getTime()) || isNaN(warranty.getTime())) {
                return res.status(400).json({ message: 'Invalid date format.' });
            }

            if (warranty < purchase) {
                return res.status(400).json({ message: 'Warranty date cannot be earlier than purchase date.' });
            }

            // Passed all checks: Save to the inventory array 
            const appliance = {
                eircode,
                applianceType,
                brand,
                modelNumber,
                serialNumber,
                purchaseDate,
                warrantyDate,
            };

            inventory.push(appliance); // Add to in-memory list

    // Save the inventory to a JSON file on the backend

    // Define the path to the JSON file where appliance records will be saved.
    // This uses the project's root directory and creates or uses a `data/inventory.json` file.
    const filePath = path.join(process.cwd(), 'data', 'inventory.json');

    try {
    //  Ensure the `data/` directory exists. If not, create it.
    // `recursive: true` allows creation of nested folders if needed.
    fs.mkdirSync(path.dirname(filePath), { recursive: true });

    //  Write the entire inventory array to the file in formatted JSON.
    // `null, 2` ensures the JSON is nicely indented for readability.
    fs.writeFileSync(filePath, JSON.stringify(inventory, null, 2));
    } catch (err) {
    // If writing to file fails, log the error and send a generic failure response.
    // We don’t expose the internal error to the user for security reasons.
    console.error('File write failed:', err);
    return res.status(500).json({ message: 'Failed to save appliance to inventory.' });
    }

    // Return a success response with confirmation message and updated inventory count.
    return res.status(200).json({
    message: 'Appliance successfully registered!',
    data: appliance,
    inventoryCount: inventory.length
    });
        }
