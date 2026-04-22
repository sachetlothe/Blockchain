// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title ProductTransactionFrontend
/// @notice Marketplace contract used by the web frontend in Assignment 3.
contract ProductTransactionFrontend {
    struct Product {
        uint256 id;
        string name;
        uint256 price;
        address payable seller;
        address buyer;
        bool isSold;
    }

    Product[] private products;

    event ProductAdded(uint256 indexed productId, string name, uint256 price, address indexed seller);
    event ProductPurchased(uint256 indexed productId, address indexed buyer, uint256 price);

    function addProduct(string memory name, uint256 price) external {
        require(bytes(name).length > 0, "Name cannot be empty");
        require(price > 0, "Price must be greater than zero");

        products.push(
            Product({
                id: products.length,
                name: name,
                price: price,
                seller: payable(msg.sender),
                buyer: address(0),
                isSold: false
            })
        );

        emit ProductAdded(products.length - 1, name, price, msg.sender);
    }

    function buyProduct(uint256 productId) external payable {
        require(productId < products.length, "Product does not exist");

        Product storage product = products[productId];

        require(!product.isSold, "Product already sold");
        require(msg.sender != product.seller, "Seller cannot buy own product");
        require(msg.value == product.price, "Incorrect payment value");

        product.isSold = true;
        product.buyer = msg.sender;
        product.seller.transfer(msg.value);

        emit ProductPurchased(productId, msg.sender, msg.value);
    }

    function getProducts() external view returns (Product[] memory) {
        return products;
    }

    /// @notice Seeds sample products for easier frontend demonstration.
    function seedDemoProducts() external {
        if (products.length == 0) {
            products.push(Product(0, "Lab Manual", 10000000000000000, payable(msg.sender), address(0), false));
            products.push(Product(1, "USB Wallet", 20000000000000000, payable(msg.sender), address(0), false));
            emit ProductAdded(0, "Lab Manual", 10000000000000000, msg.sender);
            emit ProductAdded(1, "USB Wallet", 20000000000000000, msg.sender);
        }
    }
}

