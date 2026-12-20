// Rich problem statements, examples, constraints, hints, and solutions keyed by Striver 180 problem ID.
window.PROBLEM_DETAILS = {
  110: {
    description: `
      <p>Given a root node reference of a <strong>Binary Search Tree (BST)</strong> and a <code>key</code>, delete the node with the given key in the BST. Return the <em>root node reference</em> (possibly updated) of the BST.</p>
      <p>Basically, the deletion can be divided into two stages:</p>
      <ol style="padding-left:20px;margin:8px 0 12px;color:var(--text-primary)">
        <li>Search for a node to remove.</li>
        <li>If the node is found, delete the node while preserving the BST property.</li>
      </ol>
    `,
    examples: [
      {
        input: 'root = [5,3,6,2,4,null,7], key = 3',
        output: '[5,4,6,2,null,null,7]',
        explanation: 'Given key to delete is 3. We find the node with value 3 and delete it. Replacing it with its inorder successor (4) gives [5,4,6,2,null,null,7]. Another valid answer is [5,2,6,null,4,null,7].'
      },
      {
        input: 'root = [5,3,6,2,4,null,7], key = 0',
        output: '[5,3,6,2,4,null,7]',
        explanation: 'The tree does not contain a node with value = 0, so the tree remains unchanged.'
      },
      {
        input: 'root = [], key = 0',
        output: '[]',
        explanation: 'Empty tree remains empty.'
      }
    ],
    constraints: [
      'The number of nodes in the tree is in the range [0, 10⁴].',
      '-10⁵ <= Node.val <= 10⁵',
      'Each node has a unique value.',
      'root is a valid binary search tree.',
      '-10⁵ <= key <= 10⁵'
    ],
    hints: [
      'Use BST ordering to search for `key`: go left if `key < root->val`, right if `key > root->val`.',
      'When found, handle 3 cases: (1) leaf node → return `nullptr`; (2) only one child → return that child; (3) two children → replace value with the inorder successor (minimum node in the right subtree), then recursively delete that successor from `root->right`.',
      'Follow-up: Can you solve it in O(height of tree) time complexity?'
    ],
    editorial: {
      summary: 'Recursively locate the target node using BST search. Once found: if it has 0 or 1 child, bypass it by returning the non-null child (or `nullptr`). If it has 2 children, copy the minimum value from its right subtree (inorder successor) into `root->val` and recursively delete that duplicate node from `root->right`.',
      time: 'O(H) — O(log N) balanced, O(N) skewed',
      space: 'O(H) recursion stack',
      lang: 'cpp',
      solution: `/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 * };
 */
class Solution {
    TreeNode* findMin(TreeNode* node) {
        while (node && node->left) node = node->left;
        return node;
    }
public:
    TreeNode* deleteNode(TreeNode* root, int key) {
        if (!root) return nullptr;

        if (key < root->val) {
            root->left = deleteNode(root->left, key);
        } else if (key > root->val) {
            root->right = deleteNode(root->right, key);
        } else {
            // Case 1 & 2: 0 or 1 child
            if (!root->left) return root->right;
            if (!root->right) return root->left;

            // Case 3: 2 children -> replace with inorder successor
            TreeNode* succ = findMin(root->right);
            root->val = succ->val;
            root->right = deleteNode(root->right, succ->val);
        }
        return root;
    }
};`
    }
  }
};
