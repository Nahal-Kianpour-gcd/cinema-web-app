    import { useState } from 'react'; // useState hook for managing form state
    /**
     * ApplianceForm component allows users to register their house appliances.
     * It includes validation, structured inputs, and a confirmation message.
     */
    export function ApplianceForm() {
        // State variables for each form field
        // Holds the user's input for Dublin Eircode
        const [eircode, setEircode] = useState('');
        // Stores the selected appliance type from the dropdown
        const [applianceType, setApplianceType] = useState('');
        // Stores the input for the appliance brand name
        const [brand, setBrand] = useState('');
            // Stores the model number entered by the user
        const [modelNumber, setModelNumber] = useState('');
            // Stores the appliance's serial number
        const [serialNumber, setSerialNumber] = useState('');
            // Holds the selected purchase date
        const [purchaseDate, setPurchaseDate] = useState('');
        // Holds the selected warranty expiration date
        const [warrantyDate, setWarrantyDate] = useState('');
        // Message to confirm a successful form submission
        const [confirmationMessage, setConfirmationMessage] = useState('');
        // Message to show validation or server-related errors
        const [error, setError] = useState('');
        

        // Regex patterns for validation
        const eircodePattern = '^D[0-9]{1,2}[A-Z0-9]{4}$';
    const eircodeRegex = new RegExp(eircodePattern, 'i');
    // Dublin Eircode format
        const modelRegex = /^[A-Z0-9-]{3,}$/i; // Example model number pattern
        const serialRegex = /^[A-Z0-9]{6,}$/i; // Example serial number pattern

        /**
         * Handles the form submission with client-side validation.
         */
        const handleSubmit = async (e) => {
            e.preventDefault(); // Prevent the default form submission behavior
        
            // Validation logic
            // Validate Dublin Eircode using regex
            if (!eircodeRegex.test(eircode)) {
                setError('Please enter a valid Dublin Eircode (e.g., D02X285).');
                setConfirmationMessage('');
            } 
            // Check that all required fields are filled in
            else if (!applianceType || !brand || !modelNumber || !serialNumber || !purchaseDate || !warrantyDate) {
                setError('Please complete all fields before submitting.');
                setConfirmationMessage('');
            } 
            // Validate the format of the model number
            else if (!modelRegex.test(modelNumber)) {
                setError('Invalid model number format.');
                setConfirmationMessage('');
            } 
            // Validate the format of the serial number
            else if (!serialRegex.test(serialNumber)) {
                setError('Invalid serial number format.');
                setConfirmationMessage('');
            } else {
                // If all validation passes, clear any previous errors
                setError('');
        
                try {
                    // Send the appliance data to the backend API via POST request
                    const response = await fetch('/api/register', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            eircode,
                            applianceType,
                            brand,
                            modelNumber,
                            serialNumber,
                            purchaseDate,
                            warrantyDate,
                        }),
                    });
                    // Parse the response from the backend
                    const data = await response.json();
                    // If the request was successful, show confirmation message
                    if (response.ok) {
                        setConfirmationMessage(
                            ` ${data.message}
                        
                    Appliance Details:
                        Type: ${data.data.applianceType}
                        Brand: ${data.data.brand}
                        Model: ${data.data.modelNumber}
                        Serial Number: ${data.data.serialNumber}
                        Eircode: ${data.data.eircode}
                        Purchase Date: ${data.data.purchaseDate}
                        Warranty Expiry: ${data.data.warrantyDate}
                        Total appliances registered: ${data.inventoryCount}`
                        );
                    } else {
                        // Handle server-side error message
                        setError(data.message || 'Something went wrong.');
                        setConfirmationMessage('');
                    }
                } catch (err) {
                    // Handle connection or unexpected server failure
                    setError('Failed to connect to the server.');
                    setConfirmationMessage('');
                }
            }
        };
        
        // Holds fetched inventory data
    const [inventoryList, setInventoryList] = useState([]);

    /**
     * Fetches all registered appliances using GET /api/inventory
     */
    const handleViewInventory = async () => {
    try {
        const response = await fetch('/api/inventory');
        const data = await response.json();
        console.log('Fetched inventory:', data.inventory);
        setInventoryList(data.inventory);
    } catch (err) {
        console.error('Failed to fetch inventory', err);
    }
    };

        return (
    <div className="form-wrapper">
    <div className="glow-card">
    <h1 className="text-center mb-4 ">House Appliance Inventory Form</h1>
    <form onSubmit={handleSubmit}>
                    {/* Eircode input with validation */}
                    <div className="mb-3">
                        <label className="form-label">Dublin Eircode:</label>
                        <input
                            type="text"
                            className="form-control"
                            value={eircode}
                            onChange={(e) => setEircode(e.target.value)}
                            pattern="^D[0-9]{1,2}[A-Z0-9]{4}$"
                            required
                            placeholder="e.g., D01F5P2"
                        />
                    </div>
        
                    {/* Appliance type dropdown */}
                    <div className="mb-3">
                        <label className="form-label">Appliance Type:</label>
                        <select
                            className="form-select"
                            value={applianceType}
                            onChange={(e) => setApplianceType(e.target.value)}
                            required
                        >
                            <option value="">Select an appliance</option>
                            <option value="Refrigerator">Refrigerator</option>
                            <option value="Washing Machine">Washing Machine</option>
                            <option value="Microwave">Microwave</option>
                            <option value="Dishwasher">Dishwasher</option>
                        </select>
                    </div>
        
                    {/* Brand input */}
                    <div className="mb-3">
                    <label>Brand:</label>
                        <input
                            type="text"
                            className="form-control"
                            value={brand}
                            onChange={(e) => setBrand(e.target.value)}
                                pattern="^[A-Za-z\s]+$"  // Allows only letters and spaces
                            title="Brand must only contain letters"
                            required
                        />
                    </div>
        
                    {/* Model number input */}
                    <div className="mb-3">
                        <label className="form-label">Model Number:</label>
                        <input
                            type="text"
                            className="form-control"
                            value={modelNumber}
                            onChange={(e) => setModelNumber(e.target.value)}
                            pattern="^[A-Z0-9-]{3,}$"
                            required
                            placeholder="e.g., MZ100-XL"
                        />
                    </div>
        
                    {/* Serial number input */}
                    <div className="mb-3">
                        <label className="form-label">Serial Number:</label>
                        <input
                            type="text"
                            className="form-control"
                            value={serialNumber}
                            onChange={(e) => setSerialNumber(e.target.value)}
                            pattern="^[A-Z0-9]{6,}$"
                            required
                            placeholder="e.g., SNX12345"
                        />
                    </div>
        
                    {/* Purchase date input */}
                    <div className="mb-3">
                        <label className="form-label">Purchase Date:</label>
                        <input
                            type="date"
                            className="form-control"
                            value={purchaseDate}
                            onChange={(e) => setPurchaseDate(e.target.value)}
                            required
                        />
                    </div>
        
                    {/* Warranty expiration date input */}
                    <div className="mb-3">
                        <label className="form-label">Warranty Expiration Date:</label>
                        <input
                            type="date"
                            className="form-control"
                            value={warrantyDate}
                            onChange={(e) => setWarrantyDate(e.target.value)}
                            required
                        />
                    </div>
        
                    {/* Submit button */}
                    <button type="submit" className="btn btn-primary w-100">Add to Inventory</button>
        
                    {/* Display error or success message */}
                    {error && <p className="text-danger mt-3">{error}</p>}
                    {confirmationMessage && <p className="text-success mt-3" style={{ whiteSpace: 'pre-wrap' }}>{confirmationMessage}</p>}
                    </form>
                    {/* View Inventory Button and List */}
    <button
    className="btn btn-secondary mt-3"
    type="button"
    onClick={handleViewInventory} // Calls the GET request
    >
    View Inventory
    </button>

    {/* Show Inventory List */}
    {inventoryList.length > 0 && (
    <div className="mt-4">
    <h4 className="text-dark text-center mb-3">Registered Appliances</h4>
    <ul className="list-group">
        {inventoryList.map((item, index) => (
        <li key={index} className="list-group-item">
            <strong>Type:</strong> {item.applianceType} <br />
            <strong>Brand:</strong> {item.brand} <br />
            <strong>Model:</strong> {item.modelNumber} <br />
            <strong>Serial:</strong> {item.serialNumber} <br />
            <strong>Eircode:</strong> {item.eircode} <br />
            <strong>Purchase Date:</strong> {item.purchaseDate} <br />
            <strong>Warranty Expiry:</strong> {item.warrantyDate}
        </li>
        ))}
    </ul>
    </div>
    )}
    </div>
    </div>
        );
    }
