#include <iostream>
#include <vector>

struct TreeNode {
    int value;
    TreeNode* left;
    TreeNode* right;

    explicit TreeNode(int v) : value(v), left(nullptr), right(nullptr) {}
};

class BinaryTreeSorter {
public:
    void insert(int value) {
        root = insertRec(root, value);
    }

    std::vector<int> sort(const std::vector<int>& values) {
        clear(root);
        root = nullptr;

        for (int value : values) {
            insert(value); // Average O(log n) per insertion
        }

        std::vector<int> result;
        result.reserve(values.size());
        inOrder(root, result); // O(n) traversal to extract sorted order
        return result;
    }

    ~BinaryTreeSorter() {
        clear(root);
    }

private:
    TreeNode* root = nullptr;

    static TreeNode* insertRec(TreeNode* node, int value) {
        if (node == nullptr) {
            return new TreeNode(value);
        }

        if (value < node->value) {
            node->left = insertRec(node->left, value);
        } else {
            node->right = insertRec(node->right, value);
        }

        return node;
    }

    static void inOrder(TreeNode* node, std::vector<int>& acc) {
        if (node == nullptr) {
            return;
        }

        inOrder(node->left, acc);
        acc.push_back(node->value);
        inOrder(node->right, acc);
    }

    static void clear(TreeNode* node) {
        if (node == nullptr) {
            return;
        }

        clear(node->left);
        clear(node->right);
        delete node;
    }
};

int main() {
    std::ios::sync_with_stdio(false);
    std::cin.tie(nullptr);

    int n;
    std::cin >> n;
    std::vector<int> values(n);

    for (int i = 0; i < n; ++i) {
        std::cin >> values[i];
    }

    BinaryTreeSorter sorter;
    std::vector<int> sorted = sorter.sort(values);

    for (size_t i = 0; i < sorted.size(); ++i) {
        if (i) {
            std::cout << ' ';
        }
        std::cout << sorted[i];
    }
    std::cout << '\n';

    return 0;
}
