// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title SupplyChain
 * @dev Smart contract for supply chain management. Allows the owner to register products, update their status, and retrieve product information.
 */
contract SupplyChain {
    // Owner address
    address public owner;

    // Product struct definition
    struct Product {
        string productId;
        string name;
        string manufacturer;
        string date;
        string status;
    }

    // Mapping from product ID to Product struct
    mapping(string => Product) private products;
    // Array to keep track of all product IDs for iteration
    string[] private productIds;

    // Events for logging
    event ProductRegistered(string productId, string name, string manufacturer, string date, string status);
    event ProductStatusUpdated(string productId, string oldStatus, string newStatus);

    // Modifier to restrict functions to contract owner
    modifier onlyOwner() {
        require(msg.sender == owner, "Only contract owner can perform this action");
        _;
    }

    // Constructor sets the contract deployer as the owner
    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Register a new product. Only owner can call.
     * @param _productId Unique product identifier
     * @param _name Name of the product
     * @param _manufacturer Manufacturer name
     * @param _date Date of registration
     * @param _status Initial status
     */
    function registerProduct(
        string memory _productId,
        string memory _name,
        string memory _manufacturer,
        string memory _date,
        string memory _status
    ) public onlyOwner {
        require(bytes(products[_productId].productId).length == 0, "Product already exists");
        products[_productId] = Product(_productId, _name, _manufacturer, _date, _status);
        productIds.push(_productId);
        emit ProductRegistered(_productId, _name, _manufacturer, _date, _status);
    }

    /**
     * @dev Update the status of an existing product. Only owner can call.
     * @param _productId Product identifier
     * @param _newStatus New status to set
     */
    function updateProductStatus(string memory _productId, string memory _newStatus) public onlyOwner {
        require(bytes(products[_productId].productId).length != 0, "Product does not exist");
        string memory oldStatus = products[_productId].status;
        products[_productId].status = _newStatus;
        emit ProductStatusUpdated(_productId, oldStatus, _newStatus);
    }

    /**
     * @dev Get details of a product by ID.
     * @param _productId Product identifier
     * @return Product struct
     */
    function getProduct(string memory _productId) public view returns (
        string memory, string memory, string memory, string memory, string memory
    ) {
        require(bytes(products[_productId].productId).length != 0, "Product does not exist");
        Product memory p = products[_productId];
        return (p.productId, p.name, p.manufacturer, p.date, p.status);
    }

    /**
     * @dev Get all products registered in the contract.
     * @return Array of Product structs
     */
    function getAllProducts() public view returns (
        Product[] memory
    ) {
        Product[] memory allProducts = new Product[](productIds.length);
        for (uint i = 0; i < productIds.length; i++) {
            allProducts[i] = products[productIds[i]];
        }
        return allProducts;
    }
} 