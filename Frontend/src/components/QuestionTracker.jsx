import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { BsCheckCircleFill, BsCircle, BsArrowLeft, BsChevronDown, BsChevronUp } from 'react-icons/bs'
import { AiOutlineCode, AiOutlineCheckCircle, AiOutlineClockCircle } from 'react-icons/ai'
import { FiExternalLink, FiFilter } from 'react-icons/fi'

export default function QuestionTracker() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const sheetId = searchParams.get('sheet')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [expandedTopics, setExpandedTopics] = useState({})
  const [completedQuestions, setCompletedQuestions] = useState([])

  // Sheet data with questions
  const sheetsData = {
    1: {
      title: 'Striver A2Z DSA Course/Sheet',
      author: 'Striver',
      questions: [
        // Step 1.1: Learn the basics - Patterns
        { id: 1, title: 'Pattern 1: Rectangular Star Pattern', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/square-pattern/1' },
        { id: 2, title: 'Pattern 2: Right-Angled Triangle Pattern', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-pattern/1' },
        { id: 3, title: 'Pattern 3: Right-Angled Number Pyramid', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-number/1' },
        { id: 4, title: 'Pattern 4: Right-Angled Number Pyramid - II', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-pattern-1661718455/1' },
        { id: 5, title: 'Pattern 5: Inverted Right Pyramid', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-pattern-1661492263/1' },
        { id: 6, title: 'Pattern 6: Inverted Numbered Right Pyramid', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-number-1661428795/1' },
        { id: 7, title: 'Pattern 7: Star Pyramid', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-pattern-2/1' },
        { id: 8, title: 'Pattern 8: Inverted Star Pyramid', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-pattern-1661493231/1' },
        { id: 9, title: 'Pattern 9: Diamond Star Pattern', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-pattern-4/1' },
        { id: 10, title: 'Pattern 10: Half Diamond Star Pattern', difficulty: 'Easy', topic: 'Patterns', url: 'https://www.geeksforgeeks.org/problems/triangle-pattern-5/1' },
        
        // Step 1.2: Learn the basics - Recursion
        { id: 11, title: 'Print 1 To N Without Loop', difficulty: 'Easy', topic: 'Recursion Basics', url: 'https://www.geeksforgeeks.org/problems/print-1-to-n-without-using-loops-1587115620/1' },
        { id: 12, title: 'Print GFG n times', difficulty: 'Easy', topic: 'Recursion Basics', url: 'https://www.geeksforgeeks.org/problems/print-gfg-n-times/1' },
        { id: 13, title: 'Print N to 1 without loop', difficulty: 'Easy', topic: 'Recursion Basics', url: 'https://www.geeksforgeeks.org/problems/print-n-to-1-without-loop/1' },
        { id: 14, title: 'Sum of first n terms', difficulty: 'Easy', topic: 'Recursion Basics', url: 'https://www.geeksforgeeks.org/problems/sum-of-first-n-terms5843/1' },
        { id: 15, title: 'Find all factorial numbers less than or equal to N', difficulty: 'Easy', topic: 'Recursion Basics', url: 'https://www.geeksforgeeks.org/problems/find-all-factorial-numbers-less-than-or-equal-to-n3548/0' },
        { id: 16, title: 'Reverse an Array', difficulty: 'Easy', topic: 'Recursion Basics', url: 'https://www.geeksforgeeks.org/problems/reverse-an-array/0' },
        { id: 17, title: 'Check if String is Palindrome', difficulty: 'Easy', topic: 'Recursion Basics', url: 'https://leetcode.com/problems/valid-palindrome/' },
        { id: 18, title: 'Fibonacci Number', difficulty: 'Easy', topic: 'Recursion Basics', url: 'https://leetcode.com/problems/fibonacci-number/' },
        
        // Step 1.3: Hashing
        { id: 19, title: 'Counting Frequencies of Array Elements', difficulty: 'Easy', topic: 'Hashing', url: 'https://www.geeksforgeeks.org/problems/frequency-of-array-elements-1587115620/0' },
        { id: 20, title: 'Find the highest/lowest frequency element', difficulty: 'Easy', topic: 'Hashing', url: 'https://www.geeksforgeeks.org/problems/frequency-game/1' },
        
        // Step 3.1: Arrays - Easy
        { id: 21, title: 'Largest Element in Array', difficulty: 'Easy', topic: 'Array Easy', url: 'https://www.geeksforgeeks.org/problems/largest-element-in-array4009/0' },
        { id: 22, title: 'Second Largest Element', difficulty: 'Easy', topic: 'Array Easy', url: 'https://www.geeksforgeeks.org/problems/second-largest3735/1' },
        { id: 23, title: 'Check if Array is Sorted', difficulty: 'Easy', topic: 'Array Easy', url: 'https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/' },
        { id: 24, title: 'Remove Duplicates from Sorted Array', difficulty: 'Easy', topic: 'Array Easy', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/' },
        { id: 25, title: 'Left Rotate Array by One', difficulty: 'Easy', topic: 'Array Easy', url: 'https://www.geeksforgeeks.org/problems/rotate-array-by-n-elements-1587115621/1' },
        { id: 26, title: 'Rotate Array', difficulty: 'Medium', topic: 'Array Easy', url: 'https://leetcode.com/problems/rotate-array/' },
        { id: 27, title: 'Move Zeros to End', difficulty: 'Easy', topic: 'Array Easy', url: 'https://leetcode.com/problems/move-zeroes/' },
        { id: 28, title: 'Linear Search', difficulty: 'Easy', topic: 'Array Easy', url: 'https://www.geeksforgeeks.org/problems/who-will-win-1587115621/1' },
        { id: 29, title: 'Union of Two Sorted Arrays', difficulty: 'Easy', topic: 'Array Easy', url: 'https://www.geeksforgeeks.org/problems/union-of-two-sorted-arrays-1587115621/1' },
        { id: 30, title: 'Find Missing Number', difficulty: 'Easy', topic: 'Array Easy', url: 'https://leetcode.com/problems/missing-number/' },
        { id: 31, title: 'Maximum Consecutive Ones', difficulty: 'Easy', topic: 'Array Easy', url: 'https://leetcode.com/problems/max-consecutive-ones/' },
        { id: 32, title: 'Find the number that appears once', difficulty: 'Easy', topic: 'Array Easy', url: 'https://leetcode.com/problems/single-number/' },
        { id: 33, title: 'Longest Subarray with Sum K (Positives)', difficulty: 'Easy', topic: 'Array Easy', url: 'https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1' },
        { id: 34, title: 'Longest Subarray with Sum K (Positives + Negatives)', difficulty: 'Medium', topic: 'Array Easy', url: 'https://www.geeksforgeeks.org/problems/longest-sub-array-with-sum-k0809/1' },
        
        // Step 3.2: Arrays - Medium
        { id: 35, title: 'Two Sum', difficulty: 'Easy', topic: 'Array Medium', url: 'https://leetcode.com/problems/two-sum/' },
        { id: 36, title: 'Sort Colors (Sort 0s, 1s, 2s)', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/sort-colors/' },
        { id: 37, title: 'Majority Element (>N/2 times)', difficulty: 'Easy', topic: 'Array Medium', url: 'https://leetcode.com/problems/majority-element/' },
        { id: 38, title: 'Maximum Subarray (Kadane\'s Algorithm)', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/maximum-subarray/' },
        { id: 39, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Array Medium', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
        { id: 40, title: 'Rearrange Array Elements by Sign', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/rearrange-array-elements-by-sign/' },
        { id: 41, title: 'Next Permutation', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/next-permutation/' },
        { id: 42, title: 'Leaders in an Array', difficulty: 'Easy', topic: 'Array Medium', url: 'https://www.geeksforgeeks.org/problems/leaders-in-an-array-1587115620/1' },
        { id: 43, title: 'Longest Consecutive Sequence', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' },
        { id: 44, title: 'Set Matrix Zeroes', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/set-matrix-zeroes/' },
        { id: 45, title: 'Rotate Image by 90 degrees', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/rotate-image/' },
        { id: 46, title: 'Spiral Matrix', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/spiral-matrix/' },
        { id: 47, title: 'Subarray Sum Equals K', difficulty: 'Medium', topic: 'Array Medium', url: 'https://leetcode.com/problems/subarray-sum-equals-k/' },
        
        // Step 3.3: Arrays - Hard
        { id: 48, title: 'Pascal\'s Triangle', difficulty: 'Easy', topic: 'Array Hard', url: 'https://leetcode.com/problems/pascals-triangle/' },
        { id: 49, title: 'Majority Element II (>N/3 times)', difficulty: 'Medium', topic: 'Array Hard', url: 'https://leetcode.com/problems/majority-element-ii/' },
        { id: 50, title: '3Sum', difficulty: 'Medium', topic: 'Array Hard', url: 'https://leetcode.com/problems/3sum/' },
        { id: 51, title: '4Sum', difficulty: 'Medium', topic: 'Array Hard', url: 'https://leetcode.com/problems/4sum/' },
        { id: 52, title: 'Count Number of Subarrays with Given XOR K', difficulty: 'Medium', topic: 'Array Hard', url: 'https://www.interviewbit.com/problems/subarray-with-given-xor/' },
        { id: 53, title: 'Merge Overlapping Intervals', difficulty: 'Medium', topic: 'Array Hard', url: 'https://leetcode.com/problems/merge-intervals/' },
        { id: 54, title: 'Merge Sorted Arrays', difficulty: 'Easy', topic: 'Array Hard', url: 'https://leetcode.com/problems/merge-sorted-array/' },
        { id: 55, title: 'Find Missing and Repeating Numbers', difficulty: 'Medium', topic: 'Array Hard', url: 'https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1' },
        { id: 56, title: 'Count Inversions', difficulty: 'Medium', topic: 'Array Hard', url: 'https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1' },
        { id: 57, title: 'Reverse Pairs', difficulty: 'Hard', topic: 'Array Hard', url: 'https://leetcode.com/problems/reverse-pairs/' },
        { id: 58, title: 'Maximum Product Subarray', difficulty: 'Medium', topic: 'Array Hard', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
        
        // Step 4.1: Binary Search - 1D Arrays
        { id: 59, title: 'Binary Search', difficulty: 'Easy', topic: 'Binary Search 1D', url: 'https://leetcode.com/problems/binary-search/' },
        { id: 60, title: 'Implement Lower Bound', difficulty: 'Easy', topic: 'Binary Search 1D', url: 'https://www.geeksforgeeks.org/problems/floor-in-a-sorted-array-1587115620/1' },
        { id: 61, title: 'Implement Upper Bound', difficulty: 'Easy', topic: 'Binary Search 1D', url: 'https://www.geeksforgeeks.org/problems/ceil-the-floor2802/1' },
        { id: 62, title: 'Search Insert Position', difficulty: 'Easy', topic: 'Binary Search 1D', url: 'https://leetcode.com/problems/search-insert-position/' },
        { id: 63, title: 'Floor/Ceil in Sorted Array', difficulty: 'Easy', topic: 'Binary Search 1D', url: 'https://www.geeksforgeeks.org/problems/ceil-the-floor2802/1' },
        { id: 64, title: 'Find First and Last Position', difficulty: 'Medium', topic: 'Binary Search 1D', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
        { id: 65, title: 'Count Occurrences in Sorted Array', difficulty: 'Easy', topic: 'Binary Search 1D', url: 'https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1' },
        { id: 66, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search 1D', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
        { id: 67, title: 'Search in Rotated Sorted Array II', difficulty: 'Medium', topic: 'Binary Search 1D', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array-ii/' },
        { id: 68, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search 1D', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
        { id: 69, title: 'Find out how many times array has been rotated', difficulty: 'Easy', topic: 'Binary Search 1D', url: 'https://www.geeksforgeeks.org/problems/rotation4723/1' },
        { id: 70, title: 'Single Element in Sorted Array', difficulty: 'Medium', topic: 'Binary Search 1D', url: 'https://leetcode.com/problems/single-element-in-a-sorted-array/' },
        { id: 71, title: 'Find Peak Element', difficulty: 'Medium', topic: 'Binary Search 1D', url: 'https://leetcode.com/problems/find-peak-element/' },
        
        // Step 4.2: Binary Search - Answers
        { id: 72, title: 'Square Root of a Number', difficulty: 'Easy', topic: 'Binary Search Answers', url: 'https://leetcode.com/problems/sqrtx/' },
        { id: 73, title: 'Nth Root of a Number', difficulty: 'Easy', topic: 'Binary Search Answers', url: 'https://www.geeksforgeeks.org/problems/find-nth-root-of-m5843/1' },
        { id: 74, title: 'Koko Eating Bananas', difficulty: 'Medium', topic: 'Binary Search Answers', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
        { id: 75, title: 'Minimum Days to Make M Bouquets', difficulty: 'Medium', topic: 'Binary Search Answers', url: 'https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/' },
        { id: 76, title: 'Find Smallest Divisor', difficulty: 'Medium', topic: 'Binary Search Answers', url: 'https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/' },
        { id: 77, title: 'Capacity To Ship Packages Within D Days', difficulty: 'Medium', topic: 'Binary Search Answers', url: 'https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/' },
        { id: 78, title: 'Kth Missing Positive Number', difficulty: 'Easy', topic: 'Binary Search Answers', url: 'https://leetcode.com/problems/kth-missing-positive-number/' },
        { id: 79, title: 'Aggressive Cows', difficulty: 'Hard', topic: 'Binary Search Answers', url: 'https://www.spoj.com/problems/AGGRCOW/' },
        { id: 80, title: 'Book Allocation Problem', difficulty: 'Medium', topic: 'Binary Search Answers', url: 'https://www.interviewbit.com/problems/allocate-books/' },
        { id: 81, title: 'Split Array Largest Sum', difficulty: 'Hard', topic: 'Binary Search Answers', url: 'https://leetcode.com/problems/split-array-largest-sum/' },
        { id: 82, title: 'Painter\'s Partition', difficulty: 'Hard', topic: 'Binary Search Answers', url: 'https://www.interviewbit.com/problems/painters-partition-problem/' },
        { id: 83, title: 'Minimize Max Distance to Gas Station', difficulty: 'Hard', topic: 'Binary Search Answers', url: 'https://www.geeksforgeeks.org/problems/minimize-max-distance-to-gas-station/1' },
        { id: 84, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', topic: 'Binary Search Answers', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
        { id: 85, title: 'Kth Element of Two Sorted Arrays', difficulty: 'Medium', topic: 'Binary Search Answers', url: 'https://www.geeksforgeeks.org/problems/k-th-element-of-two-sorted-array1317/1' },
        
        // Step 4.3: Binary Search - 2D Arrays
        { id: 86, title: 'Find Row with Maximum Number of 1s', difficulty: 'Easy', topic: 'Binary Search 2D', url: 'https://www.geeksforgeeks.org/problems/row-with-max-1s0023/1' },
        { id: 87, title: 'Search in a 2D Matrix', difficulty: 'Medium', topic: 'Binary Search 2D', url: 'https://leetcode.com/problems/search-a-2d-matrix/' },
        { id: 88, title: 'Search in a 2D Matrix II', difficulty: 'Medium', topic: 'Binary Search 2D', url: 'https://leetcode.com/problems/search-a-2d-matrix-ii/' },
        { id: 89, title: 'Find Peak Element II', difficulty: 'Medium', topic: 'Binary Search 2D', url: 'https://leetcode.com/problems/find-a-peak-element-ii/' },
        { id: 90, title: 'Matrix Median', difficulty: 'Hard', topic: 'Binary Search 2D', url: 'https://www.interviewbit.com/problems/matrix-median/' },
        
        // Step 5: Strings - Basic
        { id: 91, title: 'Remove Outermost Parentheses', difficulty: 'Easy', topic: 'String Basic', url: 'https://leetcode.com/problems/remove-outermost-parentheses/' },
        { id: 92, title: 'Reverse Words in a String', difficulty: 'Medium', topic: 'String Basic', url: 'https://leetcode.com/problems/reverse-words-in-a-string/' },
        { id: 93, title: 'Largest Odd Number in String', difficulty: 'Easy', topic: 'String Basic', url: 'https://leetcode.com/problems/largest-odd-number-in-string/' },
        { id: 94, title: 'Longest Common Prefix', difficulty: 'Easy', topic: 'String Basic', url: 'https://leetcode.com/problems/longest-common-prefix/' },
        { id: 95, title: 'Isomorphic Strings', difficulty: 'Easy', topic: 'String Basic', url: 'https://leetcode.com/problems/isomorphic-strings/' },
        { id: 96, title: 'Rotate String', difficulty: 'Easy', topic: 'String Basic', url: 'https://leetcode.com/problems/rotate-string/' },
        { id: 97, title: 'Valid Anagram', difficulty: 'Easy', topic: 'String Basic', url: 'https://leetcode.com/problems/valid-anagram/' },
        { id: 98, title: 'Sort Characters By Frequency', difficulty: 'Medium', topic: 'String Basic', url: 'https://leetcode.com/problems/sort-characters-by-frequency/' },
        { id: 99, title: 'Maximum Nesting Depth of Parentheses', difficulty: 'Easy', topic: 'String Basic', url: 'https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/' },
        { id: 100, title: 'Roman to Integer', difficulty: 'Easy', topic: 'String Basic', url: 'https://leetcode.com/problems/roman-to-integer/' },
        { id: 101, title: 'String to Integer (atoi)', difficulty: 'Medium', topic: 'String Basic', url: 'https://leetcode.com/problems/string-to-integer-atoi/' },
        { id: 102, title: 'Count With K Different Characters', difficulty: 'Medium', topic: 'String Basic', url: 'https://www.geeksforgeeks.org/problems/count-with-k-different-characters/1' },
        { id: 103, title: 'Longest Palindromic Substring', difficulty: 'Medium', topic: 'String Basic', url: 'https://leetcode.com/problems/longest-palindromic-substring/' },
        { id: 104, title: 'Sum of Beauty of All Substrings', difficulty: 'Medium', topic: 'String Basic', url: 'https://leetcode.com/problems/sum-of-beauty-of-all-substrings/' },
        { id: 105, title: 'Reverse Every Word in A String', difficulty: 'Easy', topic: 'String Basic', url: 'https://www.geeksforgeeks.org/problems/reverse-every-word-in-the-string/1' },
        
        // Step 6: Linked List
        { id: 82, title: 'Introduction to LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://www.geeksforgeeks.org/problems/introduction-to-linked-list/1' },
        { id: 83, title: 'Insert Node at Beginning', difficulty: 'Easy', topic: 'LinkedList', url: 'https://www.geeksforgeeks.org/problems/linked-list-insertion-1587115620/0' },
        { id: 84, title: 'Delete Node in LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://leetcode.com/problems/delete-node-in-a-linked-list/' },
        { id: 85, title: 'Count Nodes of LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://www.geeksforgeeks.org/problems/count-nodes-of-linked-list/0' },
        { id: 86, title: 'Search in LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://www.geeksforgeeks.org/problems/search-in-linked-list-1664434326/1' },
        { id: 87, title: 'Middle of LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
        { id: 88, title: 'Reverse LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://leetcode.com/problems/reverse-linked-list/' },
        { id: 89, title: 'Detect Cycle in LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://leetcode.com/problems/linked-list-cycle/' },
        { id: 90, title: 'Find Starting Point of Loop', difficulty: 'Medium', topic: 'LinkedList', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
        { id: 91, title: 'Length of Loop', difficulty: 'Easy', topic: 'LinkedList', url: 'https://www.geeksforgeeks.org/problems/find-length-of-loop/1' },
        { id: 92, title: 'Check if LinkedList is Palindrome', difficulty: 'Easy', topic: 'LinkedList', url: 'https://leetcode.com/problems/palindrome-linked-list/' },
        { id: 93, title: 'Odd Even LinkedList', difficulty: 'Medium', topic: 'LinkedList', url: 'https://leetcode.com/problems/odd-even-linked-list/' },
        { id: 94, title: 'Remove Nth Node From End', difficulty: 'Medium', topic: 'LinkedList', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
        { id: 95, title: 'Delete Middle Node', difficulty: 'Medium', topic: 'LinkedList', url: 'https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/' },
        { id: 96, title: 'Sort LinkedList', difficulty: 'Medium', topic: 'LinkedList', url: 'https://leetcode.com/problems/sort-list/' },
        { id: 97, title: 'Sort 0s, 1s and 2s in LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1' },
        { id: 98, title: 'Find Intersection Point of Two LinkedLists', difficulty: 'Easy', topic: 'LinkedList', url: 'https://leetcode.com/problems/intersection-of-two-linked-lists/' },
        { id: 99, title: 'Add 1 to a Number in LinkedList', difficulty: 'Easy', topic: 'LinkedList', url: 'https://www.geeksforgeeks.org/problems/add-1-to-a-number-represented-as-linked-list/1' },
        { id: 100, title: 'Add Two Numbers', difficulty: 'Medium', topic: 'LinkedList', url: 'https://leetcode.com/problems/add-two-numbers/' },
        
        // Step 7: Recursion
        { id: 101, title: 'Print all subsequences', difficulty: 'Easy', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/subsets-1613027340/1' },
        { id: 102, title: 'Check if there exists a subsequence with sum K', difficulty: 'Easy', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1' },
        { id: 103, title: 'Count all subsequences with sum K', difficulty: 'Medium', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1' },
        { id: 104, title: 'Generate all binary strings', difficulty: 'Easy', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/generate-all-binary-strings/1' },
        { id: 105, title: 'Generate Parentheses', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/generate-parentheses/' },
        { id: 106, title: 'Subset Sum I', difficulty: 'Easy', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/subset-sums2234/1' },
        { id: 107, title: 'Subset Sum II', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/subsets-ii/' },
        { id: 108, title: 'Combination Sum', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/combination-sum/' },
        { id: 109, title: 'Combination Sum II', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/combination-sum-ii/' },
        { id: 110, title: 'Palindrome Partitioning', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/palindrome-partitioning/' },
        { id: 111, title: 'Word Search', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/word-search/' },
        { id: 112, title: 'N-Queens', difficulty: 'Hard', topic: 'Recursion', url: 'https://leetcode.com/problems/n-queens/' },
        { id: 113, title: 'Sudoku Solver', difficulty: 'Hard', topic: 'Recursion', url: 'https://leetcode.com/problems/sudoku-solver/' },
        { id: 114, title: 'M-Coloring Problem', difficulty: 'Medium', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1' },
        { id: 115, title: 'Rat in a Maze', difficulty: 'Medium', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1' },
        { id: 116, title: 'Word Break', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/word-break/' },
        
        // Step 8: Bit Manipulation
        { id: 117, title: 'Introduction to Bit Manipulation', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/bit-manipulation-1666686020/1' },
        { id: 118, title: 'Check if ith bit is set', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/check-whether-k-th-bit-is-set-or-not-1587115620/1' },
        { id: 119, title: 'Set/Unset ith bit', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/set-kth-bit3724/1' },
        { id: 120, title: 'Toggle ith bit', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/toggle-kth-bit3426/1' },
        { id: 121, title: 'Remove last set bit', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/set-the-rightmost-unset-bit4436/1' },
        { id: 122, title: 'Check if number is power of 2', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/power-of-two/' },
        { id: 123, title: 'Count number of set bits', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/number-of-1-bits/' },
        { id: 124, title: 'Single Number', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number/' },
        { id: 125, title: 'Single Number II', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number-ii/' },
        { id: 126, title: 'Single Number III', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number-iii/' },
        { id: 127, title: 'XOR of numbers in given range', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/find-xor-of-numbers-from-l-to-r/1' },
        { id: 128, title: 'Find two numbers with odd occurrences', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/two-numbers-with-odd-occurrences5846/1' },
        { id: 129, title: 'Power Set', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/subsets/' },
        
        // Step 9: Stack and Queue
        { id: 130, title: 'Implement Stack using Arrays', difficulty: 'Easy', topic: 'Stack', url: 'https://www.geeksforgeeks.org/problems/implement-stack-using-array/1' },
        { id: 131, title: 'Implement Queue using Arrays', difficulty: 'Easy', topic: 'Queue', url: 'https://www.geeksforgeeks.org/problems/implement-queue-using-array/1' },
        { id: 132, title: 'Implement Stack using Queue', difficulty: 'Easy', topic: 'Stack', url: 'https://leetcode.com/problems/implement-stack-using-queues/' },
        { id: 133, title: 'Implement Queue using Stack', difficulty: 'Easy', topic: 'Queue', url: 'https://leetcode.com/problems/implement-queue-using-stacks/' },
        { id: 134, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', url: 'https://leetcode.com/problems/valid-parentheses/' },
        { id: 135, title: 'Min Stack', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/min-stack/' },
        { id: 136, title: 'Next Greater Element', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/next-greater-element-i/' },
        { id: 137, title: 'Next Greater Element II', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/next-greater-element-ii/' },
        { id: 138, title: 'Next Smaller Element', difficulty: 'Medium', topic: 'Stack', url: 'https://www.interviewbit.com/problems/nearest-smaller-element/' },
        { id: 139, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', topic: 'Stack', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
        { id: 140, title: 'Maximal Rectangle', difficulty: 'Hard', topic: 'Stack', url: 'https://leetcode.com/problems/maximal-rectangle/' },
        
        // Step 10: Sliding Window and Two Pointer
        { id: 141, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
        { id: 142, title: 'Max Consecutive Ones III', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/max-consecutive-ones-iii/' },
        { id: 143, title: 'Fruit Into Baskets', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/fruit-into-baskets/' },
        { id: 144, title: 'Longest Repeating Character Replacement', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
        { id: 145, title: 'Binary Subarrays With Sum', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/binary-subarrays-with-sum/' },
        { id: 146, title: 'Count Number of Nice Subarrays', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/count-number-of-nice-subarrays/' },
        { id: 147, title: 'Number of Substrings Containing All Three Characters', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/' },
        { id: 148, title: 'Minimum Window Substring', difficulty: 'Hard', topic: 'Sliding Window', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        { id: 149, title: 'Container With Most Water', difficulty: 'Medium', topic: 'Two Pointer', url: 'https://leetcode.com/problems/container-with-most-water/' },
        { id: 150, title: 'Trapping Rain Water', difficulty: 'Hard', topic: 'Two Pointer', url: 'https://leetcode.com/problems/trapping-rain-water/' },
        
        // Step 6.1: LinkedList - Learn 1D LL
        { id: 151, title: 'Introduction to LinkedList', difficulty: 'Easy', topic: 'LinkedList Learn', url: 'https://www.geeksforgeeks.org/problems/introduction-to-linked-list/1' },
        { id: 152, title: 'Insert Node at Beginning', difficulty: 'Easy', topic: 'LinkedList Learn', url: 'https://www.geeksforgeeks.org/problems/linked-list-insertion-1587115620/0' },
        { id: 153, title: 'Delete Node in LinkedList', difficulty: 'Easy', topic: 'LinkedList Learn', url: 'https://leetcode.com/problems/delete-node-in-a-linked-list/' },
        { id: 154, title: 'Count Nodes of LinkedList', difficulty: 'Easy', topic: 'LinkedList Learn', url: 'https://www.geeksforgeeks.org/problems/count-nodes-of-linked-list/0' },
        { id: 155, title: 'Search in LinkedList', difficulty: 'Easy', topic: 'LinkedList Learn', url: 'https://www.geeksforgeeks.org/problems/search-in-linked-list-1664434326/1' },
        
        // Step 6.2: LinkedList - Medium
        { id: 156, title: 'Middle of LinkedList', difficulty: 'Easy', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/middle-of-the-linked-list/' },
        { id: 157, title: 'Reverse LinkedList', difficulty: 'Easy', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/reverse-linked-list/' },
        { id: 158, title: 'Detect Cycle in LinkedList', difficulty: 'Easy', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/linked-list-cycle/' },
        { id: 159, title: 'Find Starting Point of Loop', difficulty: 'Medium', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/linked-list-cycle-ii/' },
        { id: 160, title: 'Length of Loop', difficulty: 'Easy', topic: 'LinkedList Medium', url: 'https://www.geeksforgeeks.org/problems/find-length-of-loop/1' },
        { id: 161, title: 'Check if LinkedList is Palindrome', difficulty: 'Easy', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/palindrome-linked-list/' },
        { id: 162, title: 'Odd Even LinkedList', difficulty: 'Medium', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/odd-even-linked-list/' },
        { id: 163, title: 'Remove Nth Node From End', difficulty: 'Medium', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
        { id: 164, title: 'Delete Middle Node', difficulty: 'Medium', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/' },
        { id: 165, title: 'Sort LinkedList', difficulty: 'Medium', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/sort-list/' },
        { id: 166, title: 'Sort 0s, 1s and 2s in LinkedList', difficulty: 'Easy', topic: 'LinkedList Medium', url: 'https://www.geeksforgeeks.org/problems/given-a-linked-list-of-0s-1s-and-2s-sort-it/1' },
        { id: 167, title: 'Find Intersection Point of Two LinkedLists', difficulty: 'Easy', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/intersection-of-two-linked-lists/' },
        { id: 168, title: 'Add 1 to a Number in LinkedList', difficulty: 'Easy', topic: 'LinkedList Medium', url: 'https://www.geeksforgeeks.org/problems/add-1-to-a-number-represented-as-linked-list/1' },
        { id: 169, title: 'Add Two Numbers', difficulty: 'Medium', topic: 'LinkedList Medium', url: 'https://leetcode.com/problems/add-two-numbers/' },
        
        // Step 6.3: LinkedList - Hard (DLL and Others)
        { id: 170, title: 'Introduction to Doubly LinkedList', difficulty: 'Easy', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/introduction-to-doubly-linked-list/1' },
        { id: 171, title: 'Insert at end of Doubly LinkedList', difficulty: 'Easy', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/insert-a-node-in-doubly-linked-list/1' },
        { id: 172, title: 'Delete node in Doubly LinkedList', difficulty: 'Easy', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/delete-node-in-doubly-linked-list/1' },
        { id: 173, title: 'Reverse Doubly LinkedList', difficulty: 'Easy', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/reverse-a-doubly-linked-list/1' },
        { id: 174, title: 'Find pairs with given sum in DLL', difficulty: 'Easy', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/find-pairs-with-given-sum-in-doubly-linked-list/1' },
        { id: 175, title: 'Remove duplicates from sorted DLL', difficulty: 'Easy', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/remove-duplicates-from-a-sorted-doubly-linked-list/1' },
        { id: 176, title: 'Delete all occurrences in DLL', difficulty: 'Medium', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/delete-all-occurrences-of-a-given-key-in-a-doubly-linked-list/1' },
        { id: 177, title: 'Rotate Doubly LinkedList', difficulty: 'Medium', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/rotate-doubly-linked-list-by-p-nodes/1' },
        { id: 178, title: 'Flatten A LinkedList', difficulty: 'Hard', topic: 'LinkedList Hard', url: 'https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1' },
        { id: 179, title: 'Clone LinkedList with Random Pointer', difficulty: 'Hard', topic: 'LinkedList Hard', url: 'https://leetcode.com/problems/copy-list-with-random-pointer/' },
        { id: 180, title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'LinkedList Hard', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
        { id: 181, title: 'Reverse Nodes in K-Group', difficulty: 'Hard', topic: 'LinkedList Hard', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' },
        
        // Step 7: Recursion
        { id: 182, title: 'Print all subsequences', difficulty: 'Easy', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/subsets-1613027340/1' },
        { id: 183, title: 'Check if there exists a subsequence with sum K', difficulty: 'Easy', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1' },
        { id: 184, title: 'Count all subsequences with sum K', difficulty: 'Medium', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1' },
        { id: 185, title: 'Generate all binary strings', difficulty: 'Easy', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/generate-all-binary-strings/1' },
        { id: 186, title: 'Generate Parentheses', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/generate-parentheses/' },
        { id: 187, title: 'Subset Sum I', difficulty: 'Easy', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/subset-sums2234/1' },
        { id: 188, title: 'Subset Sum II', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/subsets-ii/' },
        { id: 189, title: 'Combination Sum', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/combination-sum/' },
        { id: 190, title: 'Combination Sum II', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/combination-sum-ii/' },
        { id: 191, title: 'Combination Sum III', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/combination-sum-iii/' },
        { id: 192, title: 'Letter Combinations of a Phone Number', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/' },
        { id: 193, title: 'Palindrome Partitioning', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/palindrome-partitioning/' },
        { id: 194, title: 'Word Search', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/word-search/' },
        { id: 195, title: 'N-Queens', difficulty: 'Hard', topic: 'Recursion', url: 'https://leetcode.com/problems/n-queens/' },
        { id: 196, title: 'Sudoku Solver', difficulty: 'Hard', topic: 'Recursion', url: 'https://leetcode.com/problems/sudoku-solver/' },
        { id: 197, title: 'M-Coloring Problem', difficulty: 'Medium', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1' },
        { id: 198, title: 'Rat in a Maze', difficulty: 'Medium', topic: 'Recursion', url: 'https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1' },
        { id: 199, title: 'Word Break', difficulty: 'Medium', topic: 'Recursion', url: 'https://leetcode.com/problems/word-break/' },
        { id: 200, title: 'Permutation Sequence', difficulty: 'Hard', topic: 'Recursion', url: 'https://leetcode.com/problems/permutation-sequence/' },
        
        // Step 8: Bit Manipulation
        { id: 201, title: 'Introduction to Bit Manipulation', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/bit-manipulation-1666686020/1' },
        { id: 202, title: 'Check if ith bit is set', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/check-whether-k-th-bit-is-set-or-not-1587115620/1' },
        { id: 203, title: 'Set/Unset ith bit', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/set-kth-bit3724/1' },
        { id: 204, title: 'Toggle ith bit', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/toggle-kth-bit3426/1' },
        { id: 205, title: 'Remove last set bit', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/set-the-rightmost-unset-bit4436/1' },
        { id: 206, title: 'Check if number is power of 2', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/power-of-two/' },
        { id: 207, title: 'Count number of set bits', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/number-of-1-bits/' },
        { id: 208, title: 'Minimum Bit Flips to Convert Number', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/minimum-bit-flips-to-convert-number/' },
        { id: 209, title: 'Power Set', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/subsets/' },
        { id: 210, title: 'Single Number', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number/' },
        { id: 211, title: 'Single Number II', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number-ii/' },
        { id: 212, title: 'Single Number III', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number-iii/' },
        { id: 213, title: 'XOR of numbers in given range', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/find-xor-of-numbers-from-l-to-r/1' },
        { id: 214, title: 'Find two numbers with odd occurrences', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://www.geeksforgeeks.org/problems/two-numbers-with-odd-occurrences5846/1' },
        { id: 215, title: 'Divide Two Integers', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/divide-two-integers/' },
        
        // Step 9.1: Stack and Queue - Learning
        { id: 216, title: 'Implement Stack using Arrays', difficulty: 'Easy', topic: 'Stack Queue Learn', url: 'https://www.geeksforgeeks.org/problems/implement-stack-using-array/1' },
        { id: 217, title: 'Implement Queue using Arrays', difficulty: 'Easy', topic: 'Stack Queue Learn', url: 'https://www.geeksforgeeks.org/problems/implement-queue-using-array/1' },
        { id: 218, title: 'Implement Stack using Queue', difficulty: 'Easy', topic: 'Stack Queue Learn', url: 'https://leetcode.com/problems/implement-stack-using-queues/' },
        { id: 219, title: 'Implement Queue using Stack', difficulty: 'Easy', topic: 'Stack Queue Learn', url: 'https://leetcode.com/problems/implement-queue-using-stacks/' },
        { id: 220, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack Queue Learn', url: 'https://leetcode.com/problems/valid-parentheses/' },
        { id: 221, title: 'Min Stack', difficulty: 'Medium', topic: 'Stack Queue Learn', url: 'https://leetcode.com/problems/min-stack/' },
        { id: 222, title: 'Infix to Postfix', difficulty: 'Medium', topic: 'Stack Queue Learn', url: 'https://www.geeksforgeeks.org/problems/infix-to-postfix-1587115620/1' },
        { id: 223, title: 'Prefix to Infix', difficulty: 'Medium', topic: 'Stack Queue Learn', url: 'https://www.geeksforgeeks.org/problems/prefix-to-infix-conversion/1' },
        { id: 224, title: 'Postfix to Prefix', difficulty: 'Medium', topic: 'Stack Queue Learn', url: 'https://www.geeksforgeeks.org/problems/postfix-to-prefix-conversion/1' },
        
        // Step 9.2: Stack and Queue - Monotonic Stack/Queue
        { id: 225, title: 'Next Greater Element I', difficulty: 'Easy', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/next-greater-element-i/' },
        { id: 226, title: 'Next Greater Element II', difficulty: 'Medium', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/next-greater-element-ii/' },
        { id: 227, title: 'Next Smaller Element', difficulty: 'Medium', topic: 'Stack Queue Monotonic', url: 'https://www.interviewbit.com/problems/nearest-smaller-element/' },
        { id: 228, title: 'Number of NGEs to the right', difficulty: 'Medium', topic: 'Stack Queue Monotonic', url: 'https://www.geeksforgeeks.org/problems/number-of-nges-to-the-right/1' },
        { id: 229, title: 'Trapping Rain Water', difficulty: 'Hard', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/trapping-rain-water/' },
        { id: 230, title: 'Sum of Subarray Minimums', difficulty: 'Medium', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/sum-of-subarray-minimums/' },
        { id: 231, title: 'Asteroid Collision', difficulty: 'Medium', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/asteroid-collision/' },
        { id: 232, title: 'Sum of Subarray Ranges', difficulty: 'Medium', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/sum-of-subarray-ranges/' },
        { id: 233, title: 'Remove K Digits', difficulty: 'Medium', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/remove-k-digits/' },
        { id: 234, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
        { id: 235, title: 'Maximal Rectangle', difficulty: 'Hard', topic: 'Stack Queue Monotonic', url: 'https://leetcode.com/problems/maximal-rectangle/' },
        
        // Step 9.3: Stack and Queue - Implementation Problems
        { id: 236, title: 'Sliding Window Maximum', difficulty: 'Hard', topic: 'Stack Queue Implementation', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
        { id: 237, title: 'Stock Span Problem', difficulty: 'Medium', topic: 'Stack Queue Implementation', url: 'https://leetcode.com/problems/online-stock-span/' },
        { id: 238, title: 'The Celebrity Problem', difficulty: 'Medium', topic: 'Stack Queue Implementation', url: 'https://www.geeksforgeeks.org/problems/the-celebrity-problem/1' },
        { id: 239, title: 'LRU Cache', difficulty: 'Medium', topic: 'Stack Queue Implementation', url: 'https://leetcode.com/problems/lru-cache/' },
        { id: 240, title: 'LFU Cache', difficulty: 'Hard', topic: 'Stack Queue Implementation', url: 'https://leetcode.com/problems/lfu-cache/' },
        
        // Step 10: Sliding Window & Two Pointer (Additional)
        { id: 241, title: 'Longest Substring with At Most K Distinct Characters', difficulty: 'Medium', topic: 'Sliding Window Two Pointer', url: 'https://www.geeksforgeeks.org/problems/longest-k-unique-characters-substring0853/1' },
        { id: 242, title: 'Subarrays with K Different Integers', difficulty: 'Hard', topic: 'Sliding Window Two Pointer', url: 'https://leetcode.com/problems/subarrays-with-k-different-integers/' },
        { id: 243, title: 'Minimum Window Subsequence', difficulty: 'Hard', topic: 'Sliding Window Two Pointer', url: 'https://leetcode.com/problems/minimum-window-subsequence/' },
        
        // Step 11: Heaps (Priority Queue)
        { id: 244, title: 'Introduction to Priority Queue', difficulty: 'Easy', topic: 'Heap', url: 'https://www.geeksforgeeks.org/problems/implementation-of-priority-queue-using-binary-heap/1' },
        { id: 245, title: 'Kth Largest Element', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
        { id: 246, title: 'Kth Smallest Element', difficulty: 'Medium', topic: 'Heap', url: 'https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1' },
        { id: 247, title: 'Sort K Sorted Array', difficulty: 'Easy', topic: 'Heap', url: 'https://www.geeksforgeeks.org/problems/nearly-sorted-1587115620/1' },
        { id: 248, title: 'Merge K Sorted Arrays', difficulty: 'Medium', topic: 'Heap', url: 'https://www.geeksforgeeks.org/problems/merge-k-sorted-arrays/1' },
        { id: 249, title: 'K Most Frequent Elements', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
        { id: 250, title: 'Find Median from Data Stream', difficulty: 'Hard', topic: 'Heap', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
        { id: 251, title: 'K Closest Points to Origin', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
        { id: 252, title: 'Top K Frequent Words', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/top-k-frequent-words/' },
        { id: 253, title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'Heap', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
        { id: 254, title: 'Replace each element by its rank', difficulty: 'Easy', topic: 'Heap', url: 'https://www.geeksforgeeks.org/problems/replace-elements-by-its-rank-in-the-array/1' },
        { id: 255, title: 'Task Scheduler', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/task-scheduler/' },
        { id: 256, title: 'Hand of Straights', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/hand-of-straights/' },
        { id: 257, title: 'Design Twitter', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/design-twitter/' },
        { id: 258, title: 'Kth Largest Element in a Stream', difficulty: 'Easy', topic: 'Heap', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
        { id: 259, title: 'Maximum Sum Combination', difficulty: 'Medium', topic: 'Heap', url: 'https://www.interviewbit.com/problems/maximum-sum-combinations/' },
        { id: 260, title: 'Count Number of Pairs with Absolute Difference K', difficulty: 'Easy', topic: 'Heap', url: 'https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/' },
        
        // Step 12: Greedy Algorithms
        { id: 261, title: 'Assign Cookies', difficulty: 'Easy', topic: 'Greedy', url: 'https://leetcode.com/problems/assign-cookies/' },
        { id: 262, title: 'Lemonade Change', difficulty: 'Easy', topic: 'Greedy', url: 'https://leetcode.com/problems/lemonade-change/' },
        { id: 263, title: 'Valid Parenthesis String', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/valid-parenthesis-string/' },
        { id: 264, title: 'N meetings in one room', difficulty: 'Easy', topic: 'Greedy', url: 'https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1' },
        { id: 265, title: 'Jump Game', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/jump-game/' },
        { id: 266, title: 'Jump Game II', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/jump-game-ii/' },
        { id: 267, title: 'Minimum Platforms', difficulty: 'Medium', topic: 'Greedy', url: 'https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1' },
        { id: 268, title: 'Job Sequencing Problem', difficulty: 'Medium', topic: 'Greedy', url: 'https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1' },
        { id: 269, title: 'Fractional Knapsack', difficulty: 'Medium', topic: 'Greedy', url: 'https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1' },
        { id: 270, title: 'Minimum number of Coins', difficulty: 'Medium', topic: 'Greedy', url: 'https://www.geeksforgeeks.org/problems/-minimum-number-of-coins4426/1' },
        { id: 271, title: 'Candy', difficulty: 'Hard', topic: 'Greedy', url: 'https://leetcode.com/problems/candy/' },
        { id: 272, title: 'Shortest Job First', difficulty: 'Easy', topic: 'Greedy', url: 'https://www.geeksforgeeks.org/problems/shortest-job-first/1' },
        { id: 273, title: 'Page Faults in LRU', difficulty: 'Medium', topic: 'Greedy', url: 'https://www.geeksforgeeks.org/problems/page-faults-in-lru5603/1' },
        { id: 274, title: 'Insert Interval', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/insert-interval/' },
        { id: 275, title: 'Merge Intervals', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/merge-intervals/' },
        { id: 276, title: 'Non-overlapping Intervals', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
        
        // Step 13.1: Binary Trees - Traversals
        { id: 277, title: 'Binary Tree Representation', difficulty: 'Easy', topic: 'Binary Tree Traversals', url: 'https://www.geeksforgeeks.org/problems/introduction-to-trees/1' },
        { id: 278, title: 'Binary Tree Preorder Traversal', difficulty: 'Easy', topic: 'Binary Tree Traversals', url: 'https://leetcode.com/problems/binary-tree-preorder-traversal/' },
        { id: 279, title: 'Binary Tree Inorder Traversal', difficulty: 'Easy', topic: 'Binary Tree Traversals', url: 'https://leetcode.com/problems/binary-tree-inorder-traversal/' },
        { id: 280, title: 'Binary Tree Postorder Traversal', difficulty: 'Easy', topic: 'Binary Tree Traversals', url: 'https://leetcode.com/problems/binary-tree-postorder-traversal/' },
        { id: 281, title: 'Level Order Traversal', difficulty: 'Medium', topic: 'Binary Tree Traversals', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
        { id: 282, title: 'Iterative Preorder', difficulty: 'Medium', topic: 'Binary Tree Traversals', url: 'https://leetcode.com/problems/binary-tree-preorder-traversal/' },
        { id: 283, title: 'Iterative Inorder', difficulty: 'Medium', topic: 'Binary Tree Traversals', url: 'https://leetcode.com/problems/binary-tree-inorder-traversal/' },
        { id: 284, title: 'Iterative Postorder (2 Stack)', difficulty: 'Hard', topic: 'Binary Tree Traversals', url: 'https://leetcode.com/problems/binary-tree-postorder-traversal/' },
        { id: 285, title: 'Iterative Postorder (1 Stack)', difficulty: 'Hard', topic: 'Binary Tree Traversals', url: 'https://leetcode.com/problems/binary-tree-postorder-traversal/' },
        { id: 286, title: 'Preorder, Inorder, Postorder in One Traversal', difficulty: 'Hard', topic: 'Binary Tree Traversals', url: 'https://www.geeksforgeeks.org/problems/postorder-traversal-iterative/1' },
        
        // Step 13.2: Binary Trees - Medium Problems
        { id: 287, title: 'Height of Binary Tree', difficulty: 'Easy', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
        { id: 288, title: 'Check if Binary Tree is Balanced', difficulty: 'Easy', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/balanced-binary-tree/' },
        { id: 289, title: 'Diameter of Binary Tree', difficulty: 'Easy', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
        { id: 290, title: 'Maximum Path Sum', difficulty: 'Hard', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
        { id: 291, title: 'Same Tree', difficulty: 'Easy', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/same-tree/' },
        { id: 292, title: 'Zigzag Level Order Traversal', difficulty: 'Medium', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/' },
        { id: 293, title: 'Boundary Traversal', difficulty: 'Medium', topic: 'Binary Tree Medium', url: 'https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1' },
        { id: 294, title: 'Vertical Order Traversal', difficulty: 'Hard', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/' },
        { id: 295, title: 'Top View of Binary Tree', difficulty: 'Medium', topic: 'Binary Tree Medium', url: 'https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1' },
        { id: 296, title: 'Bottom View of Binary Tree', difficulty: 'Medium', topic: 'Binary Tree Medium', url: 'https://www.geeksforgeeks.org/problems/bottom-view-of-binary-tree/1' },
        { id: 297, title: 'Right View of Binary Tree', difficulty: 'Easy', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
        { id: 298, title: 'Left View of Binary Tree', difficulty: 'Easy', topic: 'Binary Tree Medium', url: 'https://www.geeksforgeeks.org/problems/left-view-of-binary-tree/1' },
        { id: 299, title: 'Symmetric Tree', difficulty: 'Easy', topic: 'Binary Tree Medium', url: 'https://leetcode.com/problems/symmetric-tree/' },
        { id: 300, title: 'Root to Leaf Paths', difficulty: 'Easy', topic: 'Binary Tree Medium', url: 'https://www.geeksforgeeks.org/problems/root-to-leaf-paths/1' },
        
        // Step 13.3: Binary Trees - Hard Problems
        { id: 301, title: 'Lowest Common Ancestor', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' },
        { id: 302, title: 'Width of Binary Tree', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/maximum-width-of-binary-tree/' },
        { id: 303, title: 'Children Sum Property', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://www.geeksforgeeks.org/problems/children-sum-parent/1' },
        { id: 304, title: 'Print all Nodes at distance K', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/' },
        { id: 305, title: 'Minimum time to burn Binary Tree', difficulty: 'Hard', topic: 'Binary Tree Hard', url: 'https://www.geeksforgeeks.org/problems/burning-tree/1' },
        { id: 306, title: 'Count Complete Tree Nodes', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/count-complete-tree-nodes/' },
        { id: 307, title: 'Construct Binary Tree from Preorder and Inorder', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/' },
        { id: 308, title: 'Construct Binary Tree from Postorder and Inorder', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/' },
        { id: 309, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },
        { id: 310, title: 'Morris Preorder Traversal', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/binary-tree-preorder-traversal/' },
        { id: 311, title: 'Morris Inorder Traversal', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/binary-tree-inorder-traversal/' },
        { id: 312, title: 'Flatten Binary Tree to Linked List', difficulty: 'Medium', topic: 'Binary Tree Hard', url: 'https://leetcode.com/problems/flatten-binary-tree-to-linked-list/' },
        
        // Step 14: Binary Search Trees
        { id: 313, title: 'Search in BST', difficulty: 'Easy', topic: 'BST', url: 'https://leetcode.com/problems/search-in-a-binary-search-tree/' },
        { id: 314, title: 'Ceil in BST', difficulty: 'Medium', topic: 'BST', url: 'https://www.geeksforgeeks.org/problems/implementing-ceil-in-bst/1' },
        { id: 315, title: 'Floor in BST', difficulty: 'Medium', topic: 'BST', url: 'https://www.geeksforgeeks.org/problems/floor-in-bst/1' },
        { id: 316, title: 'Insert a node in BST', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/insert-into-a-binary-search-tree/' },
        { id: 317, title: 'Delete a node in BST', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/delete-node-in-a-bst/' },
        { id: 318, title: 'Kth Smallest Element in BST', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
        { id: 319, title: 'Kth Largest Element in BST', difficulty: 'Easy', topic: 'BST', url: 'https://www.geeksforgeeks.org/problems/kth-largest-element-in-bst/1' },
        { id: 320, title: 'Validate Binary Search Tree', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
        { id: 321, title: 'LCA in BST', difficulty: 'Easy', topic: 'BST', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' },
        { id: 322, title: 'Construct BST from Preorder', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/' },
        { id: 323, title: 'Inorder Successor in BST', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/inorder-successor-in-bst/' },
        { id: 324, title: 'Inorder Predecessor in BST', difficulty: 'Medium', topic: 'BST', url: 'https://www.geeksforgeeks.org/problems/predecessor-and-successor/1' },
        { id: 325, title: 'BST Iterator', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/binary-search-tree-iterator/' },
        { id: 326, title: 'Two Sum in BST', difficulty: 'Easy', topic: 'BST', url: 'https://leetcode.com/problems/two-sum-iv-input-is-a-bst/' },
        { id: 327, title: 'Recover BST', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/recover-binary-search-tree/' },
        { id: 328, title: 'Largest BST in Binary Tree', difficulty: 'Medium', topic: 'BST', url: 'https://www.geeksforgeeks.org/problems/largest-bst/1' },
        
        // Step 15.1: Graphs - Learning
        { id: 329, title: 'Graph Representation (Adjacency Matrix)', difficulty: 'Easy', topic: 'Graph Learning', url: 'https://www.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1' },
        { id: 330, title: 'Graph Representation (Adjacency List)', difficulty: 'Easy', topic: 'Graph Learning', url: 'https://www.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1' },
        { id: 331, title: 'Connected Components', difficulty: 'Medium', topic: 'Graph Learning', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/' },
        { id: 332, title: 'BFS of Graph', difficulty: 'Easy', topic: 'Graph BFS/DFS', url: 'https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1' },
        { id: 333, title: 'DFS of Graph', difficulty: 'Easy', topic: 'Graph BFS/DFS', url: 'https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1' },
        { id: 334, title: 'Number of Provinces', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/number-of-provinces/' },
        { id: 335, title: 'Number of Islands', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/number-of-islands/' },
        { id: 336, title: 'Flood Fill', difficulty: 'Easy', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/flood-fill/' },
        { id: 337, title: 'Rotten Oranges', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/rotting-oranges/' },
        { id: 338, title: 'Detect Cycle in Undirected Graph (BFS)', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1' },
        { id: 339, title: 'Detect Cycle in Undirected Graph (DFS)', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1' },
        { id: 340, title: 'Distance of nearest cell having 1', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://www.geeksforgeeks.org/problems/distance-of-nearest-cell-having-1-1587115620/1' },
        { id: 341, title: 'Surrounded Regions', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/surrounded-regions/' },
        { id: 342, title: 'Number of Enclaves', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/number-of-enclaves/' },
        { id: 343, title: 'Word Ladder I', difficulty: 'Hard', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/word-ladder/' },
        { id: 344, title: 'Word Ladder II', difficulty: 'Hard', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/word-ladder-ii/' },
        { id: 345, title: 'Number of Distinct Islands', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://www.geeksforgeeks.org/problems/number-of-distinct-islands/1' },
        { id: 346, title: 'Is Graph Bipartite (BFS)', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/is-graph-bipartite/' },
        { id: 347, title: 'Is Graph Bipartite (DFS)', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/is-graph-bipartite/' },
        { id: 348, title: 'Detect Cycle in Directed Graph (DFS)', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1' },
        { id: 349, title: 'Eventual Safe States', difficulty: 'Medium', topic: 'Graph BFS/DFS', url: 'https://leetcode.com/problems/find-eventual-safe-states/' },
        { id: 350, title: 'Topological Sort (DFS)', difficulty: 'Medium', topic: 'Graph Topo Sort', url: 'https://www.geeksforgeeks.org/problems/topological-sort/1' },
        { id: 351, title: 'Topological Sort (BFS/Kahns Algorithm)', difficulty: 'Medium', topic: 'Graph Topo Sort', url: 'https://www.geeksforgeeks.org/problems/topological-sort/1' },
        { id: 352, title: 'Detect Cycle in Directed Graph (BFS)', difficulty: 'Medium', topic: 'Graph Topo Sort', url: 'https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1' },
        { id: 353, title: 'Course Schedule I', difficulty: 'Medium', topic: 'Graph Topo Sort', url: 'https://leetcode.com/problems/course-schedule/' },
        { id: 354, title: 'Course Schedule II', difficulty: 'Medium', topic: 'Graph Topo Sort', url: 'https://leetcode.com/problems/course-schedule-ii/' },
        { id: 355, title: 'Find Eventual Safe States (BFS)', difficulty: 'Medium', topic: 'Graph Topo Sort', url: 'https://leetcode.com/problems/find-eventual-safe-states/' },
        { id: 356, title: 'Alien Dictionary', difficulty: 'Hard', topic: 'Graph Topo Sort', url: 'https://www.geeksforgeeks.org/problems/alien-dictionary/1' },
        
        // Step 15.2: Graphs - Shortest Path Algorithms
        { id: 357, title: 'Shortest Path in UG with unit weights', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph-having-unit-distance/1' },
        { id: 358, title: 'Shortest Path in DAG', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://www.geeksforgeeks.org/problems/shortest-path-in-undirected-graph/1' },
        { id: 359, title: 'Dijkstra Algorithm', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1' },
        { id: 360, title: 'Print Shortest Path - Dijkstra', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://www.geeksforgeeks.org/problems/shortest-path-in-weighted-undirected-graph/1' },
        { id: 361, title: 'Shortest path in Binary Maze', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://www.geeksforgeeks.org/problems/shortest-path-in-a-binary-maze-1655453161/1' },
        { id: 362, title: 'Path with Minimum Effort', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://leetcode.com/problems/path-with-minimum-effort/' },
        { id: 363, title: 'Cheapest Flights Within K Stops', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' },
        { id: 364, title: 'Network Delay Time', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://leetcode.com/problems/network-delay-time/' },
        { id: 365, title: 'Minimum Multiplications to reach End', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://www.geeksforgeeks.org/problems/minimum-multiplications-to-reach-end/1' },
        { id: 366, title: 'Number of Ways to Arrive at Destination', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/' },
        { id: 367, title: 'Bellman Ford Algorithm', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1' },
        { id: 368, title: 'Floyd Warshall Algorithm', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1' },
        { id: 369, title: 'City With the Smallest Number of Neighbors', difficulty: 'Medium', topic: 'Graph Shortest Path', url: 'https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/' },
        
        // Step 15.3: Graphs - MST and Other
        { id: 370, title: 'Minimum Spanning Tree (Prims)', difficulty: 'Medium', topic: 'Graph MST', url: 'https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1' },
        { id: 371, title: 'Minimum Spanning Tree (Kruskals)', difficulty: 'Medium', topic: 'Graph MST', url: 'https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1' },
        { id: 372, title: 'Disjoint Set Union by Rank', difficulty: 'Medium', topic: 'Graph MST', url: 'https://www.geeksforgeeks.org/problems/disjoint-set-union-find/1' },
        { id: 373, title: 'Disjoint Set Union by Size', difficulty: 'Medium', topic: 'Graph MST', url: 'https://www.geeksforgeeks.org/problems/disjoint-set-union-find/1' },
        { id: 374, title: 'Number of Operations to Make Network Connected', difficulty: 'Medium', topic: 'Graph MST', url: 'https://leetcode.com/problems/number-of-operations-to-make-network-connected/' },
        { id: 375, title: 'Most Stones Removed', difficulty: 'Medium', topic: 'Graph MST', url: 'https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/' },
        { id: 376, title: 'Accounts Merge', difficulty: 'Medium', topic: 'Graph MST', url: 'https://leetcode.com/problems/accounts-merge/' },
        { id: 377, title: 'Number of Islands II', difficulty: 'Hard', topic: 'Graph MST', url: 'https://leetcode.com/problems/number-of-islands-ii/' },
        { id: 378, title: 'Making a Large Island', difficulty: 'Hard', topic: 'Graph MST', url: 'https://leetcode.com/problems/making-a-large-island/' },
        { id: 379, title: 'Swim in Rising Water', difficulty: 'Hard', topic: 'Graph MST', url: 'https://leetcode.com/problems/swim-in-rising-water/' },
        { id: 380, title: 'Bridges in Graph', difficulty: 'Hard', topic: 'Graph Other', url: 'https://leetcode.com/problems/critical-connections-in-a-network/' },
        { id: 381, title: 'Articulation Point', difficulty: 'Hard', topic: 'Graph Other', url: 'https://www.geeksforgeeks.org/problems/articulation-point-1/1' },
        { id: 382, title: 'Kosaraju Algorithm (SCC)', difficulty: 'Hard', topic: 'Graph Other', url: 'https://www.geeksforgeeks.org/problems/strongly-connected-components-kosarajus-algo/1' },
        
        // Step 16.1: Dynamic Programming - 1D DP
        { id: 383, title: 'Introduction to DP', difficulty: 'Easy', topic: 'DP 1D', url: 'https://www.geeksforgeeks.org/problems/introduction-to-dp/1' },
        { id: 384, title: 'Climbing Stairs', difficulty: 'Easy', topic: 'DP 1D', url: 'https://leetcode.com/problems/climbing-stairs/' },
        { id: 385, title: 'Frog Jump', difficulty: 'Easy', topic: 'DP 1D', url: 'https://www.geeksforgeeks.org/problems/geek-jump/1' },
        { id: 386, title: 'Frog Jump with K Distance', difficulty: 'Medium', topic: 'DP 1D', url: 'https://www.geeksforgeeks.org/problems/minimal-cost/1' },
        { id: 387, title: 'House Robber', difficulty: 'Medium', topic: 'DP 1D', url: 'https://leetcode.com/problems/house-robber/' },
        { id: 388, title: 'House Robber II', difficulty: 'Medium', topic: 'DP 1D', url: 'https://leetcode.com/problems/house-robber-ii/' },
        { id: 389, title: 'Ninja Training', difficulty: 'Medium', topic: 'DP 1D', url: 'https://www.geeksforgeeks.org/problems/geeks-training/1' },
        
        // Step 16.2: Dynamic Programming - 2D/3D DP and Grids
        { id: 390, title: 'Unique Paths', difficulty: 'Medium', topic: 'DP 2D Grids', url: 'https://leetcode.com/problems/unique-paths/' },
        { id: 391, title: 'Unique Paths II', difficulty: 'Medium', topic: 'DP 2D Grids', url: 'https://leetcode.com/problems/unique-paths-ii/' },
        { id: 392, title: 'Minimum Path Sum', difficulty: 'Medium', topic: 'DP 2D Grids', url: 'https://leetcode.com/problems/minimum-path-sum/' },
        { id: 393, title: 'Triangle', difficulty: 'Medium', topic: 'DP 2D Grids', url: 'https://leetcode.com/problems/triangle/' },
        { id: 394, title: 'Maximum Falling Path Sum', difficulty: 'Medium', topic: 'DP 2D Grids', url: 'https://leetcode.com/problems/minimum-falling-path-sum/' },
        { id: 395, title: 'Cherry Pickup II', difficulty: 'Hard', topic: 'DP 2D Grids', url: 'https://leetcode.com/problems/cherry-pickup-ii/' },
        { id: 396, title: 'Ninja and his friends', difficulty: 'Hard', topic: 'DP 2D Grids', url: 'https://www.geeksforgeeks.org/problems/chocolates-pickup/1' },
        
        // Step 16.3: Dynamic Programming - Subsequences
        { id: 397, title: 'Subset Sum Equals to Target', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://www.geeksforgeeks.org/problems/subset-sum-problem-1611555638/1' },
        { id: 398, title: 'Partition Equal Subset Sum', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
        { id: 399, title: 'Partition with Given Difference', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://www.geeksforgeeks.org/problems/partitions-with-given-difference/1' },
        { id: 400, title: 'Count Subsets with Sum K', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://www.geeksforgeeks.org/problems/perfect-sum-problem5633/1' },
        { id: 401, title: 'Target Sum', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://leetcode.com/problems/target-sum/' },
        { id: 402, title: '0/1 Knapsack', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1' },
        { id: 403, title: 'Minimum Coins', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://leetcode.com/problems/coin-change/' },
        { id: 404, title: 'Coin Change II', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://leetcode.com/problems/coin-change-ii/' },
        { id: 405, title: 'Unbounded Knapsack', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://www.geeksforgeeks.org/problems/knapsack-with-duplicate-items4201/1' },
        { id: 406, title: 'Rod Cutting Problem', difficulty: 'Medium', topic: 'DP Subsequences', url: 'https://www.geeksforgeeks.org/problems/rod-cutting0840/1' },
        
        // Step 16.4: Dynamic Programming - Strings
        { id: 407, title: 'Longest Common Subsequence', difficulty: 'Medium', topic: 'DP Strings', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
        { id: 408, title: 'Print Longest Common Subsequence', difficulty: 'Medium', topic: 'DP Strings', url: 'https://www.geeksforgeeks.org/problems/print-all-lcs-sequences3413/1' },
        { id: 409, title: 'Longest Common Substring', difficulty: 'Medium', topic: 'DP Strings', url: 'https://www.geeksforgeeks.org/problems/longest-common-substring1452/1' },
        { id: 410, title: 'Longest Palindromic Subsequence', difficulty: 'Medium', topic: 'DP Strings', url: 'https://leetcode.com/problems/longest-palindromic-subsequence/' },
        { id: 411, title: 'Minimum Insertions to Make String Palindrome', difficulty: 'Hard', topic: 'DP Strings', url: 'https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/' },
        { id: 412, title: 'Minimum Deletions to Make String Palindrome', difficulty: 'Medium', topic: 'DP Strings', url: 'https://www.geeksforgeeks.org/problems/minimum-number-of-deletions4610/1' },
        { id: 413, title: 'Shortest Common Supersequence', difficulty: 'Hard', topic: 'DP Strings', url: 'https://leetcode.com/problems/shortest-common-supersequence/' },
        { id: 414, title: 'Distinct Subsequences', difficulty: 'Hard', topic: 'DP Strings', url: 'https://leetcode.com/problems/distinct-subsequences/' },
        { id: 415, title: 'Edit Distance', difficulty: 'Hard', topic: 'DP Strings', url: 'https://leetcode.com/problems/edit-distance/' },
        { id: 416, title: 'Wildcard Matching', difficulty: 'Hard', topic: 'DP Strings', url: 'https://leetcode.com/problems/wildcard-matching/' },
        { id: 417, title: 'Regular Expression Matching', difficulty: 'Hard', topic: 'DP Strings', url: 'https://leetcode.com/problems/regular-expression-matching/' },
        
        // Step 16.5: Dynamic Programming - Stocks
        { id: 418, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'DP Stocks', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
        { id: 419, title: 'Buy and Sell Stock II', difficulty: 'Medium', topic: 'DP Stocks', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/' },
        { id: 420, title: 'Buy and Sell Stock III', difficulty: 'Hard', topic: 'DP Stocks', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/' },
        { id: 421, title: 'Buy and Sell Stock IV', difficulty: 'Hard', topic: 'DP Stocks', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/' },
        { id: 422, title: 'Buy and Sell Stock with Cooldown', difficulty: 'Medium', topic: 'DP Stocks', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/' },
        { id: 423, title: 'Buy and Sell Stock with Transaction Fee', difficulty: 'Medium', topic: 'DP Stocks', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/' },
        
        // Step 16.6: Dynamic Programming - LIS and Variations
        { id: 424, title: 'Longest Increasing Subsequence', difficulty: 'Medium', topic: 'DP LIS', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
        { id: 425, title: 'Print Longest Increasing Subsequence', difficulty: 'Medium', topic: 'DP LIS', url: 'https://www.geeksforgeeks.org/problems/printing-longest-increasing-subsequence/1' },
        { id: 426, title: 'Largest Divisible Subset', difficulty: 'Medium', topic: 'DP LIS', url: 'https://leetcode.com/problems/largest-divisible-subset/' },
        { id: 427, title: 'Longest String Chain', difficulty: 'Medium', topic: 'DP LIS', url: 'https://leetcode.com/problems/longest-string-chain/' },
        { id: 428, title: 'Longest Bitonic Subsequence', difficulty: 'Medium', topic: 'DP LIS', url: 'https://www.geeksforgeeks.org/problems/longest-bitonic-subsequence0824/1' },
        { id: 429, title: 'Number of Longest Increasing Subsequence', difficulty: 'Medium', topic: 'DP LIS', url: 'https://leetcode.com/problems/number-of-longest-increasing-subsequence/' },
        
        // Step 16.7: Dynamic Programming - Matrix Chain Multiplication (MCM)
        { id: 430, title: 'Matrix Chain Multiplication', difficulty: 'Hard', topic: 'DP MCM', url: 'https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1' },
        { id: 431, title: 'Minimum Cost to Cut the Stick', difficulty: 'Hard', topic: 'DP MCM', url: 'https://leetcode.com/problems/minimum-cost-to-cut-a-stick/' },
        { id: 432, title: 'Burst Balloons', difficulty: 'Hard', topic: 'DP MCM', url: 'https://leetcode.com/problems/burst-balloons/' },
        { id: 433, title: 'Evaluate Boolean Expression to True', difficulty: 'Hard', topic: 'DP MCM', url: 'https://www.geeksforgeeks.org/problems/boolean-parenthesization5610/1' },
        { id: 434, title: 'Palindrome Partitioning II', difficulty: 'Hard', topic: 'DP MCM', url: 'https://leetcode.com/problems/palindrome-partitioning-ii/' },
        { id: 435, title: 'Partition Array for Maximum Sum', difficulty: 'Medium', topic: 'DP MCM', url: 'https://leetcode.com/problems/partition-array-for-maximum-sum/' },
        
        // Step 16.8: Dynamic Programming - Partition DP
        { id: 436, title: 'Maximum Rectangle Area with all 1s', difficulty: 'Hard', topic: 'DP Partition', url: 'https://leetcode.com/problems/maximal-rectangle/' },
        { id: 437, title: 'Count Square Submatrices with All Ones', difficulty: 'Medium', topic: 'DP Partition', url: 'https://leetcode.com/problems/count-square-submatrices-with-all-ones/' },
        
        // Step 16.9: Dynamic Programming - DP on Trees
        { id: 438, title: 'Diameter of Binary Tree', difficulty: 'Easy', topic: 'DP Trees', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
        { id: 439, title: 'Maximum Path Sum', difficulty: 'Hard', topic: 'DP Trees', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
        { id: 440, title: 'Maximum Path Sum from any node', difficulty: 'Medium', topic: 'DP Trees', url: 'https://www.geeksforgeeks.org/problems/maximum-path-sum/1' },
        
        // Step 17: Tries
        { id: 441, title: 'Implement Trie', difficulty: 'Medium', topic: 'Trie', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
        { id: 442, title: 'Implement Trie II', difficulty: 'Medium', topic: 'Trie', url: 'https://www.geeksforgeeks.org/problems/trie-insert-and-search0651/1' },
        { id: 443, title: 'Longest String with All Prefixes', difficulty: 'Medium', topic: 'Trie', url: 'https://www.geeksforgeeks.org/problems/longest-word-in-dictionary/1' },
        { id: 444, title: 'Number of Distinct Substrings', difficulty: 'Hard', topic: 'Trie', url: 'https://www.geeksforgeeks.org/problems/count-of-distinct-substrings/1' },
        { id: 445, title: 'Power Set using Bit Manipulation', difficulty: 'Medium', topic: 'Trie', url: 'https://leetcode.com/problems/subsets/' },
        { id: 446, title: 'Maximum XOR of Two Numbers', difficulty: 'Medium', topic: 'Trie', url: 'https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/' },
        { id: 447, title: 'Maximum XOR With an Element From Array', difficulty: 'Hard', topic: 'Trie', url: 'https://leetcode.com/problems/maximum-xor-with-an-element-from-array/' },
        
        // Step 18: Strings (Advanced)
        { id: 448, title: 'Minimum Add to Make Parentheses Valid', difficulty: 'Medium', topic: 'String Advanced', url: 'https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/' },
        { id: 449, title: 'Minimum Number of Flips', difficulty: 'Medium', topic: 'String Advanced', url: 'https://www.geeksforgeeks.org/problems/min-number-of-flips3210/1' },
        { id: 450, title: 'Z-Algorithm', difficulty: 'Hard', topic: 'String Advanced', url: 'https://www.geeksforgeeks.org/problems/search-pattern0205/1' },
        { id: 451, title: 'KMP Algorithm', difficulty: 'Hard', topic: 'String Advanced', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/' },
        { id: 452, title: 'Shortest Palindrome', difficulty: 'Hard', topic: 'String Advanced', url: 'https://leetcode.com/problems/shortest-palindrome/' },
        { id: 453, title: 'Rabin Karp', difficulty: 'Medium', topic: 'String Advanced', url: 'https://leetcode.com/problems/repeated-string-match/' },
        { id: 454, title: 'Count Palindromic Subsequences', difficulty: 'Hard', topic: 'String Advanced', url: 'https://leetcode.com/problems/count-different-palindromic-subsequences/' },
        { id: 455, title: 'Minimum Window Substring', difficulty: 'Hard', topic: 'String Advanced', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        { id: 456, title: 'Count and Say', difficulty: 'Medium', topic: 'String Advanced', url: 'https://leetcode.com/problems/count-and-say/' },
      ]
    },
    2: {
      title: 'NeetCode 150',
      author: 'NeetCode',
      questions: [
        // Arrays & Hashing
        { id: 1, title: 'Contains Duplicate', difficulty: 'Easy', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/contains-duplicate/' },
        { id: 2, title: 'Valid Anagram', difficulty: 'Easy', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/valid-anagram/' },
        { id: 3, title: 'Two Sum', difficulty: 'Easy', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/two-sum/' },
        { id: 4, title: 'Group Anagrams', difficulty: 'Medium', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/group-anagrams/' },
        { id: 5, title: 'Top K Frequent Elements', difficulty: 'Medium', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
        { id: 6, title: 'Product of Array Except Self', difficulty: 'Medium', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
        { id: 7, title: 'Valid Sudoku', difficulty: 'Medium', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/valid-sudoku/' },
        { id: 8, title: 'Encode and Decode Strings', difficulty: 'Medium', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/encode-and-decode-strings/' },
        { id: 9, title: 'Longest Consecutive Sequence', difficulty: 'Medium', topic: 'Arrays & Hashing', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' },
        
        // Two Pointers
        { id: 10, title: 'Valid Palindrome', difficulty: 'Easy', topic: 'Two Pointers', url: 'https://leetcode.com/problems/valid-palindrome/' },
        { id: 11, title: 'Two Sum II', difficulty: 'Medium', topic: 'Two Pointers', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
        { id: 12, title: '3Sum', difficulty: 'Medium', topic: 'Two Pointers', url: 'https://leetcode.com/problems/3sum/' },
        { id: 13, title: 'Container With Most Water', difficulty: 'Medium', topic: 'Two Pointers', url: 'https://leetcode.com/problems/container-with-most-water/' },
        { id: 14, title: 'Trapping Rain Water', difficulty: 'Hard', topic: 'Two Pointers', url: 'https://leetcode.com/problems/trapping-rain-water/' },
        
        // Sliding Window
        { id: 15, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Sliding Window', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
        { id: 16, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
        { id: 17, title: 'Longest Repeating Character Replacement', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
        { id: 18, title: 'Permutation in String', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/permutation-in-string/' },
        { id: 19, title: 'Minimum Window Substring', difficulty: 'Hard', topic: 'Sliding Window', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        { id: 20, title: 'Sliding Window Maximum', difficulty: 'Hard', topic: 'Sliding Window', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
        
        // Stack
        { id: 21, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', url: 'https://leetcode.com/problems/valid-parentheses/' },
        { id: 22, title: 'Min Stack', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/min-stack/' },
        { id: 23, title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/' },
        { id: 24, title: 'Generate Parentheses', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/generate-parentheses/' },
        { id: 25, title: 'Daily Temperatures', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/daily-temperatures/' },
        { id: 26, title: 'Car Fleet', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/car-fleet/' },
        { id: 27, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', topic: 'Stack', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
        
        // Binary Search
        { id: 28, title: 'Binary Search', difficulty: 'Easy', topic: 'Binary Search', url: 'https://leetcode.com/problems/binary-search/' },
        { id: 29, title: 'Search a 2D Matrix', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/search-a-2d-matrix/' },
        { id: 30, title: 'Koko Eating Bananas', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/koko-eating-bananas/' },
        { id: 31, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
        { id: 32, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
        { id: 33, title: 'Time Based Key-Value Store', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/time-based-key-value-store/' },
        { id: 34, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', topic: 'Binary Search', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
        
        // Linked List
        { id: 35, title: 'Reverse Linked List', difficulty: 'Easy', topic: 'Linked List', url: 'https://leetcode.com/problems/reverse-linked-list/' },
        { id: 36, title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
        { id: 37, title: 'Reorder List', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/reorder-list/' },
        { id: 38, title: 'Remove Nth Node From End of List', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
        { id: 39, title: 'Copy List with Random Pointer', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/copy-list-with-random-pointer/' },
        { id: 40, title: 'Add Two Numbers', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/add-two-numbers/' },
        { id: 41, title: 'Linked List Cycle', difficulty: 'Easy', topic: 'Linked List', url: 'https://leetcode.com/problems/linked-list-cycle/' },
        { id: 42, title: 'Find the Duplicate Number', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/find-the-duplicate-number/' },
        { id: 43, title: 'LRU Cache', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/lru-cache/' },
        { id: 44, title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'Linked List', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
        { id: 45, title: 'Reverse Nodes in k-Group', difficulty: 'Hard', topic: 'Linked List', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' },
        
        // Trees
        { id: 46, title: 'Invert Binary Tree', difficulty: 'Easy', topic: 'Trees', url: 'https://leetcode.com/problems/invert-binary-tree/' },
        { id: 47, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', topic: 'Trees', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
        { id: 48, title: 'Diameter of Binary Tree', difficulty: 'Easy', topic: 'Trees', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
        { id: 49, title: 'Balanced Binary Tree', difficulty: 'Easy', topic: 'Trees', url: 'https://leetcode.com/problems/balanced-binary-tree/' },
        { id: 50, title: 'Same Tree', difficulty: 'Easy', topic: 'Trees', url: 'https://leetcode.com/problems/same-tree/' },
        { id: 51, title: 'Subtree of Another Tree', difficulty: 'Easy', topic: 'Trees', url: 'https://leetcode.com/problems/subtree-of-another-tree/' },
        { id: 52, title: 'Lowest Common Ancestor of BST', difficulty: 'Easy', topic: 'Trees', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' },
        { id: 53, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', topic: 'Trees', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
        { id: 54, title: 'Binary Tree Right Side View', difficulty: 'Medium', topic: 'Trees', url: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
        { id: 55, title: 'Count Good Nodes in Binary Tree', difficulty: 'Medium', topic: 'Trees', url: 'https://leetcode.com/problems/count-good-nodes-in-binary-tree/' },
        { id: 56, title: 'Validate Binary Search Tree', difficulty: 'Medium', topic: 'Trees', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
        { id: 57, title: 'Kth Smallest Element in a BST', difficulty: 'Medium', topic: 'Trees', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
        { id: 58, title: 'Construct Binary Tree from Preorder and Inorder', difficulty: 'Medium', topic: 'Trees', url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/' },
        { id: 59, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', topic: 'Trees', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
        { id: 60, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', topic: 'Trees', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },
        
        // Tries
        { id: 61, title: 'Implement Trie', difficulty: 'Medium', topic: 'Tries', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
        { id: 62, title: 'Design Add and Search Words Data Structure', difficulty: 'Medium', topic: 'Tries', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
        { id: 63, title: 'Word Search II', difficulty: 'Hard', topic: 'Tries', url: 'https://leetcode.com/problems/word-search-ii/' },
        
        // Heap / Priority Queue
        { id: 64, title: 'Kth Largest Element in a Stream', difficulty: 'Easy', topic: 'Heap Priority Queue', url: 'https://leetcode.com/problems/kth-largest-element-in-a-stream/' },
        { id: 65, title: 'Last Stone Weight', difficulty: 'Easy', topic: 'Heap Priority Queue', url: 'https://leetcode.com/problems/last-stone-weight/' },
        { id: 66, title: 'K Closest Points to Origin', difficulty: 'Medium', topic: 'Heap Priority Queue', url: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
        { id: 67, title: 'Kth Largest Element in an Array', difficulty: 'Medium', topic: 'Heap Priority Queue', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
        { id: 68, title: 'Task Scheduler', difficulty: 'Medium', topic: 'Heap Priority Queue', url: 'https://leetcode.com/problems/task-scheduler/' },
        { id: 69, title: 'Design Twitter', difficulty: 'Medium', topic: 'Heap Priority Queue', url: 'https://leetcode.com/problems/design-twitter/' },
        { id: 70, title: 'Find Median from Data Stream', difficulty: 'Hard', topic: 'Heap Priority Queue', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
        
        // Backtracking
        { id: 71, title: 'Subsets', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/subsets/' },
        { id: 72, title: 'Combination Sum', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/combination-sum/' },
        { id: 73, title: 'Permutations', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/permutations/' },
        { id: 74, title: 'Subsets II', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/subsets-ii/' },
        { id: 75, title: 'Combination Sum II', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/combination-sum-ii/' },
        { id: 76, title: 'Word Search', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/word-search/' },
        { id: 77, title: 'Palindrome Partitioning', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/palindrome-partitioning/' },
        { id: 78, title: 'Letter Combinations of a Phone Number', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/' },
        { id: 79, title: 'N-Queens', difficulty: 'Hard', topic: 'Backtracking', url: 'https://leetcode.com/problems/n-queens/' },
        
        // Graphs
        { id: 80, title: 'Number of Islands', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/number-of-islands/' },
        { id: 81, title: 'Clone Graph', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/clone-graph/' },
        { id: 82, title: 'Max Area of Island', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/max-area-of-island/' },
        { id: 83, title: 'Pacific Atlantic Water Flow', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' },
        { id: 84, title: 'Surrounded Regions', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/surrounded-regions/' },
        { id: 85, title: 'Rotting Oranges', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/rotting-oranges/' },
        { id: 86, title: 'Walls and Gates', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/walls-and-gates/' },
        { id: 87, title: 'Course Schedule', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/course-schedule/' },
        { id: 88, title: 'Course Schedule II', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/course-schedule-ii/' },
        { id: 89, title: 'Redundant Connection', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/redundant-connection/' },
        { id: 90, title: 'Number of Connected Components', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/' },
        { id: 91, title: 'Graph Valid Tree', difficulty: 'Medium', topic: 'Graphs', url: 'https://leetcode.com/problems/graph-valid-tree/' },
        { id: 92, title: 'Word Ladder', difficulty: 'Hard', topic: 'Graphs', url: 'https://leetcode.com/problems/word-ladder/' },
        
        // Advanced Graphs
        { id: 93, title: 'Reconstruct Itinerary', difficulty: 'Hard', topic: 'Advanced Graphs', url: 'https://leetcode.com/problems/reconstruct-itinerary/' },
        { id: 94, title: 'Min Cost to Connect All Points', difficulty: 'Medium', topic: 'Advanced Graphs', url: 'https://leetcode.com/problems/min-cost-to-connect-all-points/' },
        { id: 95, title: 'Network Delay Time', difficulty: 'Medium', topic: 'Advanced Graphs', url: 'https://leetcode.com/problems/network-delay-time/' },
        { id: 96, title: 'Swim in Rising Water', difficulty: 'Hard', topic: 'Advanced Graphs', url: 'https://leetcode.com/problems/swim-in-rising-water/' },
        { id: 97, title: 'Alien Dictionary', difficulty: 'Hard', topic: 'Advanced Graphs', url: 'https://leetcode.com/problems/alien-dictionary/' },
        { id: 98, title: 'Cheapest Flights Within K Stops', difficulty: 'Medium', topic: 'Advanced Graphs', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' },
        
        // 1-D DP
        { id: 99, title: 'Climbing Stairs', difficulty: 'Easy', topic: '1-D DP', url: 'https://leetcode.com/problems/climbing-stairs/' },
        { id: 100, title: 'Min Cost Climbing Stairs', difficulty: 'Easy', topic: '1-D DP', url: 'https://leetcode.com/problems/min-cost-climbing-stairs/' },
        { id: 101, title: 'House Robber', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/house-robber/' },
        { id: 102, title: 'House Robber II', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/house-robber-ii/' },
        { id: 103, title: 'Longest Palindromic Substring', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/longest-palindromic-substring/' },
        { id: 104, title: 'Palindromic Substrings', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/palindromic-substrings/' },
        { id: 105, title: 'Decode Ways', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/decode-ways/' },
        { id: 106, title: 'Coin Change', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/coin-change/' },
        { id: 107, title: 'Maximum Product Subarray', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
        { id: 108, title: 'Word Break', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/word-break/' },
        { id: 109, title: 'Longest Increasing Subsequence', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
        { id: 110, title: 'Partition Equal Subset Sum', difficulty: 'Medium', topic: '1-D DP', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
        
        // 2-D DP
        { id: 111, title: 'Unique Paths', difficulty: 'Medium', topic: '2-D DP', url: 'https://leetcode.com/problems/unique-paths/' },
        { id: 112, title: 'Longest Common Subsequence', difficulty: 'Medium', topic: '2-D DP', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
        { id: 113, title: 'Best Time to Buy and Sell Stock with Cooldown', difficulty: 'Medium', topic: '2-D DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/' },
        { id: 114, title: 'Coin Change II', difficulty: 'Medium', topic: '2-D DP', url: 'https://leetcode.com/problems/coin-change-ii/' },
        { id: 115, title: 'Target Sum', difficulty: 'Medium', topic: '2-D DP', url: 'https://leetcode.com/problems/target-sum/' },
        { id: 116, title: 'Interleaving String', difficulty: 'Medium', topic: '2-D DP', url: 'https://leetcode.com/problems/interleaving-string/' },
        { id: 117, title: 'Longest Increasing Path in Matrix', difficulty: 'Hard', topic: '2-D DP', url: 'https://leetcode.com/problems/longest-increasing-path-in-a-matrix/' },
        { id: 118, title: 'Distinct Subsequences', difficulty: 'Hard', topic: '2-D DP', url: 'https://leetcode.com/problems/distinct-subsequences/' },
        { id: 119, title: 'Edit Distance', difficulty: 'Hard', topic: '2-D DP', url: 'https://leetcode.com/problems/edit-distance/' },
        { id: 120, title: 'Burst Balloons', difficulty: 'Hard', topic: '2-D DP', url: 'https://leetcode.com/problems/burst-balloons/' },
        { id: 121, title: 'Regular Expression Matching', difficulty: 'Hard', topic: '2-D DP', url: 'https://leetcode.com/problems/regular-expression-matching/' },
        
        // Greedy
        { id: 122, title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/maximum-subarray/' },
        { id: 123, title: 'Jump Game', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/jump-game/' },
        { id: 124, title: 'Jump Game II', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/jump-game-ii/' },
        { id: 125, title: 'Gas Station', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/gas-station/' },
        { id: 126, title: 'Hand of Straights', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/hand-of-straights/' },
        { id: 127, title: 'Merge Triplets to Form Target', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/merge-triplets-to-form-target-triplet/' },
        { id: 128, title: 'Partition Labels', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/partition-labels/' },
        { id: 129, title: 'Valid Parenthesis String', difficulty: 'Medium', topic: 'Greedy', url: 'https://leetcode.com/problems/valid-parenthesis-string/' },
        
        // Intervals
        { id: 130, title: 'Insert Interval', difficulty: 'Medium', topic: 'Intervals', url: 'https://leetcode.com/problems/insert-interval/' },
        { id: 131, title: 'Merge Intervals', difficulty: 'Medium', topic: 'Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
        { id: 132, title: 'Non-overlapping Intervals', difficulty: 'Medium', topic: 'Intervals', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
        { id: 133, title: 'Meeting Rooms', difficulty: 'Easy', topic: 'Intervals', url: 'https://leetcode.com/problems/meeting-rooms/' },
        { id: 134, title: 'Meeting Rooms II', difficulty: 'Medium', topic: 'Intervals', url: 'https://leetcode.com/problems/meeting-rooms-ii/' },
        { id: 135, title: 'Minimum Interval to Include Each Query', difficulty: 'Hard', topic: 'Intervals', url: 'https://leetcode.com/problems/minimum-interval-to-include-each-query/' },
        
        // Math & Geometry
        { id: 136, title: 'Rotate Image', difficulty: 'Medium', topic: 'Math & Geometry', url: 'https://leetcode.com/problems/rotate-image/' },
        { id: 137, title: 'Spiral Matrix', difficulty: 'Medium', topic: 'Math & Geometry', url: 'https://leetcode.com/problems/spiral-matrix/' },
        { id: 138, title: 'Set Matrix Zeroes', difficulty: 'Medium', topic: 'Math & Geometry', url: 'https://leetcode.com/problems/set-matrix-zeroes/' },
        { id: 139, title: 'Happy Number', difficulty: 'Easy', topic: 'Math & Geometry', url: 'https://leetcode.com/problems/happy-number/' },
        { id: 140, title: 'Plus One', difficulty: 'Easy', topic: 'Math & Geometry', url: 'https://leetcode.com/problems/plus-one/' },
        { id: 141, title: 'Pow(x, n)', difficulty: 'Medium', topic: 'Math & Geometry', url: 'https://leetcode.com/problems/powx-n/' },
        { id: 142, title: 'Multiply Strings', difficulty: 'Medium', topic: 'Math & Geometry', url: 'https://leetcode.com/problems/multiply-strings/' },
        { id: 143, title: 'Detect Squares', difficulty: 'Medium', topic: 'Math & Geometry', url: 'https://leetcode.com/problems/detect-squares/' },
        
        // Bit Manipulation
        { id: 144, title: 'Single Number', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number/' },
        { id: 145, title: 'Number of 1 Bits', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/number-of-1-bits/' },
        { id: 146, title: 'Counting Bits', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/counting-bits/' },
        { id: 147, title: 'Reverse Bits', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/reverse-bits/' },
        { id: 148, title: 'Missing Number', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/missing-number/' },
        { id: 149, title: 'Sum of Two Integers', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/sum-of-two-integers/' },
        { id: 150, title: 'Reverse Integer', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/reverse-integer/' },
      ]
    },
    3: {
      title: 'Blind 75',
      author: 'Blind',
      questions: [
        // Array
        { id: 1, title: 'Two Sum', difficulty: 'Easy', topic: 'Array', url: 'https://leetcode.com/problems/two-sum/' },
        { id: 2, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Array', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
        { id: 3, title: 'Contains Duplicate', difficulty: 'Easy', topic: 'Array', url: 'https://leetcode.com/problems/contains-duplicate/' },
        { id: 4, title: 'Product of Array Except Self', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
        { id: 5, title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/maximum-subarray/' },
        { id: 6, title: 'Maximum Product Subarray', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
        { id: 7, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
        { id: 8, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
        { id: 9, title: '3Sum', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/3sum/' },
        { id: 10, title: 'Container With Most Water', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/container-with-most-water/' },
        
        // Binary
        { id: 11, title: 'Sum of Two Integers', difficulty: 'Medium', topic: 'Binary', url: 'https://leetcode.com/problems/sum-of-two-integers/' },
        { id: 12, title: 'Number of 1 Bits', difficulty: 'Easy', topic: 'Binary', url: 'https://leetcode.com/problems/number-of-1-bits/' },
        { id: 13, title: 'Counting Bits', difficulty: 'Easy', topic: 'Binary', url: 'https://leetcode.com/problems/counting-bits/' },
        { id: 14, title: 'Missing Number', difficulty: 'Easy', topic: 'Binary', url: 'https://leetcode.com/problems/missing-number/' },
        { id: 15, title: 'Reverse Bits', difficulty: 'Easy', topic: 'Binary', url: 'https://leetcode.com/problems/reverse-bits/' },
        
        // Dynamic Programming
        { id: 16, title: 'Climbing Stairs', difficulty: 'Easy', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/climbing-stairs/' },
        { id: 17, title: 'Coin Change', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/coin-change/' },
        { id: 18, title: 'Longest Increasing Subsequence', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
        { id: 19, title: 'Longest Common Subsequence', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
        { id: 20, title: 'Word Break', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/word-break/' },
        { id: 21, title: 'Combination Sum IV', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/combination-sum-iv/' },
        { id: 22, title: 'House Robber', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/house-robber/' },
        { id: 23, title: 'House Robber II', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/house-robber-ii/' },
        { id: 24, title: 'Decode Ways', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/decode-ways/' },
        { id: 25, title: 'Unique Paths', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/unique-paths/' },
        { id: 26, title: 'Jump Game', difficulty: 'Medium', topic: 'Dynamic Programming', url: 'https://leetcode.com/problems/jump-game/' },
        
        // Graph
        { id: 27, title: 'Clone Graph', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/clone-graph/' },
        { id: 28, title: 'Course Schedule', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/course-schedule/' },
        { id: 29, title: 'Pacific Atlantic Water Flow', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/pacific-atlantic-water-flow/' },
        { id: 30, title: 'Number of Islands', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/number-of-islands/' },
        { id: 31, title: 'Longest Consecutive Sequence', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' },
        { id: 32, title: 'Alien Dictionary', difficulty: 'Hard', topic: 'Graph', url: 'https://leetcode.com/problems/alien-dictionary/' },
        { id: 33, title: 'Graph Valid Tree', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/graph-valid-tree/' },
        { id: 34, title: 'Number of Connected Components', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/' },
        
        // Interval
        { id: 35, title: 'Insert Interval', difficulty: 'Medium', topic: 'Interval', url: 'https://leetcode.com/problems/insert-interval/' },
        { id: 36, title: 'Merge Intervals', difficulty: 'Medium', topic: 'Interval', url: 'https://leetcode.com/problems/merge-intervals/' },
        { id: 37, title: 'Non-overlapping Intervals', difficulty: 'Medium', topic: 'Interval', url: 'https://leetcode.com/problems/non-overlapping-intervals/' },
        { id: 38, title: 'Meeting Rooms', difficulty: 'Easy', topic: 'Interval', url: 'https://leetcode.com/problems/meeting-rooms/' },
        { id: 39, title: 'Meeting Rooms II', difficulty: 'Medium', topic: 'Interval', url: 'https://leetcode.com/problems/meeting-rooms-ii/' },
        
        // Linked List
        { id: 40, title: 'Reverse Linked List', difficulty: 'Easy', topic: 'Linked List', url: 'https://leetcode.com/problems/reverse-linked-list/' },
        { id: 41, title: 'Detect Cycle in Linked List', difficulty: 'Easy', topic: 'Linked List', url: 'https://leetcode.com/problems/linked-list-cycle/' },
        { id: 42, title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
        { id: 43, title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'Linked List', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
        { id: 44, title: 'Remove Nth Node From End', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
        { id: 45, title: 'Reorder List', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/reorder-list/' },
        
        // Matrix
        { id: 46, title: 'Set Matrix Zeroes', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/set-matrix-zeroes/' },
        { id: 47, title: 'Spiral Matrix', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/spiral-matrix/' },
        { id: 48, title: 'Rotate Image', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/rotate-image/' },
        { id: 49, title: 'Word Search', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/word-search/' },
        
        // String
        { id: 50, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'String', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
        { id: 51, title: 'Longest Repeating Character Replacement', difficulty: 'Medium', topic: 'String', url: 'https://leetcode.com/problems/longest-repeating-character-replacement/' },
        { id: 52, title: 'Minimum Window Substring', difficulty: 'Hard', topic: 'String', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        { id: 53, title: 'Valid Anagram', difficulty: 'Easy', topic: 'String', url: 'https://leetcode.com/problems/valid-anagram/' },
        { id: 54, title: 'Group Anagrams', difficulty: 'Medium', topic: 'String', url: 'https://leetcode.com/problems/group-anagrams/' },
        { id: 55, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'String', url: 'https://leetcode.com/problems/valid-parentheses/' },
        { id: 56, title: 'Valid Palindrome', difficulty: 'Easy', topic: 'String', url: 'https://leetcode.com/problems/valid-palindrome/' },
        { id: 57, title: 'Longest Palindromic Substring', difficulty: 'Medium', topic: 'String', url: 'https://leetcode.com/problems/longest-palindromic-substring/' },
        { id: 58, title: 'Palindromic Substrings', difficulty: 'Medium', topic: 'String', url: 'https://leetcode.com/problems/palindromic-substrings/' },
        { id: 59, title: 'Encode and Decode Strings', difficulty: 'Medium', topic: 'String', url: 'https://leetcode.com/problems/encode-and-decode-strings/' },
        
        // Tree
        { id: 60, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', topic: 'Tree', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
        { id: 61, title: 'Same Tree', difficulty: 'Easy', topic: 'Tree', url: 'https://leetcode.com/problems/same-tree/' },
        { id: 62, title: 'Invert Binary Tree', difficulty: 'Easy', topic: 'Tree', url: 'https://leetcode.com/problems/invert-binary-tree/' },
        { id: 63, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', topic: 'Tree', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
        { id: 64, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
        { id: 65, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', topic: 'Tree', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },
        { id: 66, title: 'Subtree of Another Tree', difficulty: 'Easy', topic: 'Tree', url: 'https://leetcode.com/problems/subtree-of-another-tree/' },
        { id: 67, title: 'Construct Binary Tree from Preorder and Inorder', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/' },
        { id: 68, title: 'Validate Binary Search Tree', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
        { id: 69, title: 'Kth Smallest Element in a BST', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
        { id: 70, title: 'Lowest Common Ancestor of BST', difficulty: 'Easy', topic: 'Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/' },
        { id: 71, title: 'Implement Trie', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
        { id: 72, title: 'Add and Search Word', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
        { id: 73, title: 'Word Search II', difficulty: 'Hard', topic: 'Tree', url: 'https://leetcode.com/problems/word-search-ii/' },
        
        // Heap
        { id: 74, title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'Heap', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
        { id: 75, title: 'Find Median from Data Stream', difficulty: 'Hard', topic: 'Heap', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
      ]
    },
    4: {
      title: 'Leetcode Top Interview 150',
      author: 'Leetcode',
      questions: [
        // Array / String
        { id: 1, title: 'Merge Sorted Array', difficulty: 'Easy', topic: 'Array String', url: 'https://leetcode.com/problems/merge-sorted-array/' },
        { id: 2, title: 'Remove Element', difficulty: 'Easy', topic: 'Array String', url: 'https://leetcode.com/problems/remove-element/' },
        { id: 3, title: 'Remove Duplicates from Sorted Array', difficulty: 'Easy', topic: 'Array String', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/' },
        { id: 4, title: 'Remove Duplicates from Sorted Array II', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/' },
        { id: 5, title: 'Majority Element', difficulty: 'Easy', topic: 'Array String', url: 'https://leetcode.com/problems/majority-element/' },
        { id: 6, title: 'Rotate Array', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/rotate-array/' },
        { id: 7, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Array String', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
        { id: 8, title: 'Best Time to Buy and Sell Stock II', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/' },
        { id: 9, title: 'Jump Game', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/jump-game/' },
        { id: 10, title: 'Jump Game II', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/jump-game-ii/' },
        { id: 11, title: 'H-Index', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/h-index/' },
        { id: 12, title: 'Insert Delete GetRandom O(1)', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/insert-delete-getrandom-o1/' },
        { id: 13, title: 'Product of Array Except Self', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
        { id: 14, title: 'Gas Station', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/gas-station/' },
        { id: 15, title: 'Candy', difficulty: 'Hard', topic: 'Array String', url: 'https://leetcode.com/problems/candy/' },
        { id: 16, title: 'Trapping Rain Water', difficulty: 'Hard', topic: 'Array String', url: 'https://leetcode.com/problems/trapping-rain-water/' },
        { id: 17, title: 'Roman to Integer', difficulty: 'Easy', topic: 'Array String', url: 'https://leetcode.com/problems/roman-to-integer/' },
        { id: 18, title: 'Integer to Roman', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/integer-to-roman/' },
        { id: 19, title: 'Length of Last Word', difficulty: 'Easy', topic: 'Array String', url: 'https://leetcode.com/problems/length-of-last-word/' },
        { id: 20, title: 'Longest Common Prefix', difficulty: 'Easy', topic: 'Array String', url: 'https://leetcode.com/problems/longest-common-prefix/' },
        { id: 21, title: 'Reverse Words in a String', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/reverse-words-in-a-string/' },
        { id: 22, title: 'Zigzag Conversion', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/zigzag-conversion/' },
        { id: 23, title: 'Find Index of First Occurrence', difficulty: 'Medium', topic: 'Array String', url: 'https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/' },
        { id: 24, title: 'Text Justification', difficulty: 'Hard', topic: 'Array String', url: 'https://leetcode.com/problems/text-justification/' },
        
        // Two Pointers
        { id: 25, title: 'Valid Palindrome', difficulty: 'Easy', topic: 'Two Pointers', url: 'https://leetcode.com/problems/valid-palindrome/' },
        { id: 26, title: 'Is Subsequence', difficulty: 'Easy', topic: 'Two Pointers', url: 'https://leetcode.com/problems/is-subsequence/' },
        { id: 27, title: 'Two Sum II', difficulty: 'Medium', topic: 'Two Pointers', url: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/' },
        { id: 28, title: 'Container With Most Water', difficulty: 'Medium', topic: 'Two Pointers', url: 'https://leetcode.com/problems/container-with-most-water/' },
        { id: 29, title: '3Sum', difficulty: 'Medium', topic: 'Two Pointers', url: 'https://leetcode.com/problems/3sum/' },
        
        // Sliding Window
        { id: 30, title: 'Minimum Size Subarray Sum', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/minimum-size-subarray-sum/' },
        { id: 31, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', topic: 'Sliding Window', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
        { id: 32, title: 'Substring with Concatenation of All Words', difficulty: 'Hard', topic: 'Sliding Window', url: 'https://leetcode.com/problems/substring-with-concatenation-of-all-words/' },
        { id: 33, title: 'Minimum Window Substring', difficulty: 'Hard', topic: 'Sliding Window', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        
        // Matrix
        { id: 34, title: 'Valid Sudoku', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/valid-sudoku/' },
        { id: 35, title: 'Spiral Matrix', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/spiral-matrix/' },
        { id: 36, title: 'Rotate Image', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/rotate-image/' },
        { id: 37, title: 'Set Matrix Zeroes', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/set-matrix-zeroes/' },
        { id: 38, title: 'Game of Life', difficulty: 'Medium', topic: 'Matrix', url: 'https://leetcode.com/problems/game-of-life/' },
        
        // Hashmap
        { id: 39, title: 'Ransom Note', difficulty: 'Easy', topic: 'Hashmap', url: 'https://leetcode.com/problems/ransom-note/' },
        { id: 40, title: 'Isomorphic Strings', difficulty: 'Easy', topic: 'Hashmap', url: 'https://leetcode.com/problems/isomorphic-strings/' },
        { id: 41, title: 'Word Pattern', difficulty: 'Easy', topic: 'Hashmap', url: 'https://leetcode.com/problems/word-pattern/' },
        { id: 42, title: 'Valid Anagram', difficulty: 'Easy', topic: 'Hashmap', url: 'https://leetcode.com/problems/valid-anagram/' },
        { id: 43, title: 'Group Anagrams', difficulty: 'Medium', topic: 'Hashmap', url: 'https://leetcode.com/problems/group-anagrams/' },
        { id: 44, title: 'Two Sum', difficulty: 'Easy', topic: 'Hashmap', url: 'https://leetcode.com/problems/two-sum/' },
        { id: 45, title: 'Happy Number', difficulty: 'Easy', topic: 'Hashmap', url: 'https://leetcode.com/problems/happy-number/' },
        { id: 46, title: 'Contains Duplicate II', difficulty: 'Easy', topic: 'Hashmap', url: 'https://leetcode.com/problems/contains-duplicate-ii/' },
        { id: 47, title: 'Longest Consecutive Sequence', difficulty: 'Medium', topic: 'Hashmap', url: 'https://leetcode.com/problems/longest-consecutive-sequence/' },
        
        // Intervals
        { id: 48, title: 'Summary Ranges', difficulty: 'Easy', topic: 'Intervals', url: 'https://leetcode.com/problems/summary-ranges/' },
        { id: 49, title: 'Merge Intervals', difficulty: 'Medium', topic: 'Intervals', url: 'https://leetcode.com/problems/merge-intervals/' },
        { id: 50, title: 'Insert Interval', difficulty: 'Medium', topic: 'Intervals', url: 'https://leetcode.com/problems/insert-interval/' },
        { id: 51, title: 'Minimum Number of Arrows', difficulty: 'Medium', topic: 'Intervals', url: 'https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/' },
        
        // Stack
        { id: 52, title: 'Valid Parentheses', difficulty: 'Easy', topic: 'Stack', url: 'https://leetcode.com/problems/valid-parentheses/' },
        { id: 53, title: 'Simplify Path', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/simplify-path/' },
        { id: 54, title: 'Min Stack', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/min-stack/' },
        { id: 55, title: 'Evaluate Reverse Polish Notation', difficulty: 'Medium', topic: 'Stack', url: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/' },
        { id: 56, title: 'Basic Calculator', difficulty: 'Hard', topic: 'Stack', url: 'https://leetcode.com/problems/basic-calculator/' },
        
        // Linked List
        { id: 57, title: 'Linked List Cycle', difficulty: 'Easy', topic: 'Linked List', url: 'https://leetcode.com/problems/linked-list-cycle/' },
        { id: 58, title: 'Add Two Numbers', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/add-two-numbers/' },
        { id: 59, title: 'Merge Two Sorted Lists', difficulty: 'Easy', topic: 'Linked List', url: 'https://leetcode.com/problems/merge-two-sorted-lists/' },
        { id: 60, title: 'Copy List with Random Pointer', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/copy-list-with-random-pointer/' },
        { id: 61, title: 'Reverse Linked List II', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/reverse-linked-list-ii/' },
        { id: 62, title: 'Reverse Nodes in k-Group', difficulty: 'Hard', topic: 'Linked List', url: 'https://leetcode.com/problems/reverse-nodes-in-k-group/' },
        { id: 63, title: 'Remove Nth Node From End', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/remove-nth-node-from-end-of-list/' },
        { id: 64, title: 'Remove Duplicates from Sorted List II', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/remove-duplicates-from-sorted-list-ii/' },
        { id: 65, title: 'Rotate List', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/rotate-list/' },
        { id: 66, title: 'Partition List', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/partition-list/' },
        { id: 67, title: 'LRU Cache', difficulty: 'Medium', topic: 'Linked List', url: 'https://leetcode.com/problems/lru-cache/' },
        
        // Binary Tree General
        { id: 68, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', topic: 'Binary Tree', url: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/' },
        { id: 69, title: 'Same Tree', difficulty: 'Easy', topic: 'Binary Tree', url: 'https://leetcode.com/problems/same-tree/' },
        { id: 70, title: 'Invert Binary Tree', difficulty: 'Easy', topic: 'Binary Tree', url: 'https://leetcode.com/problems/invert-binary-tree/' },
        { id: 71, title: 'Symmetric Tree', difficulty: 'Easy', topic: 'Binary Tree', url: 'https://leetcode.com/problems/symmetric-tree/' },
        { id: 72, title: 'Construct Binary Tree from Preorder and Inorder', difficulty: 'Medium', topic: 'Binary Tree', url: 'https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/' },
        { id: 73, title: 'Construct Binary Tree from Inorder and Postorder', difficulty: 'Medium', topic: 'Binary Tree', url: 'https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/' },
        { id: 74, title: 'Populating Next Right Pointers', difficulty: 'Medium', topic: 'Binary Tree', url: 'https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/' },
        { id: 75, title: 'Flatten Binary Tree to Linked List', difficulty: 'Medium', topic: 'Binary Tree', url: 'https://leetcode.com/problems/flatten-binary-tree-to-linked-list/' },
        { id: 76, title: 'Path Sum', difficulty: 'Easy', topic: 'Binary Tree', url: 'https://leetcode.com/problems/path-sum/' },
        { id: 77, title: 'Sum Root to Leaf Numbers', difficulty: 'Medium', topic: 'Binary Tree', url: 'https://leetcode.com/problems/sum-root-to-leaf-numbers/' },
        { id: 78, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', topic: 'Binary Tree', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
        { id: 79, title: 'Binary Search Tree Iterator', difficulty: 'Medium', topic: 'Binary Tree', url: 'https://leetcode.com/problems/binary-search-tree-iterator/' },
        { id: 80, title: 'Count Complete Tree Nodes', difficulty: 'Medium', topic: 'Binary Tree', url: 'https://leetcode.com/problems/count-complete-tree-nodes/' },
        { id: 81, title: 'Lowest Common Ancestor', difficulty: 'Medium', topic: 'Binary Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' },
        
        // Binary Tree BFS
        { id: 82, title: 'Binary Tree Right Side View', difficulty: 'Medium', topic: 'Binary Tree BFS', url: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
        { id: 83, title: 'Average of Levels in Binary Tree', difficulty: 'Easy', topic: 'Binary Tree BFS', url: 'https://leetcode.com/problems/average-of-levels-in-binary-tree/' },
        { id: 84, title: 'Binary Tree Level Order Traversal', difficulty: 'Medium', topic: 'Binary Tree BFS', url: 'https://leetcode.com/problems/binary-tree-level-order-traversal/' },
        { id: 85, title: 'Binary Tree Zigzag Level Order', difficulty: 'Medium', topic: 'Binary Tree BFS', url: 'https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/' },
        
        // Binary Search Tree
        { id: 86, title: 'Minimum Absolute Difference in BST', difficulty: 'Easy', topic: 'BST', url: 'https://leetcode.com/problems/minimum-absolute-difference-in-bst/' },
        { id: 87, title: 'Kth Smallest Element in BST', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/kth-smallest-element-in-a-bst/' },
        { id: 88, title: 'Validate Binary Search Tree', difficulty: 'Medium', topic: 'BST', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
        
        // Graph General
        { id: 89, title: 'Number of Islands', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/number-of-islands/' },
        { id: 90, title: 'Surrounded Regions', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/surrounded-regions/' },
        { id: 91, title: 'Clone Graph', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/clone-graph/' },
        { id: 92, title: 'Evaluate Division', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/evaluate-division/' },
        { id: 93, title: 'Course Schedule', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/course-schedule/' },
        { id: 94, title: 'Course Schedule II', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/course-schedule-ii/' },
        
        // Graph BFS
        { id: 95, title: 'Snakes and Ladders', difficulty: 'Medium', topic: 'Graph BFS', url: 'https://leetcode.com/problems/snakes-and-ladders/' },
        { id: 96, title: 'Minimum Genetic Mutation', difficulty: 'Medium', topic: 'Graph BFS', url: 'https://leetcode.com/problems/minimum-genetic-mutation/' },
        { id: 97, title: 'Word Ladder', difficulty: 'Hard', topic: 'Graph BFS', url: 'https://leetcode.com/problems/word-ladder/' },
        
        // Trie
        { id: 98, title: 'Implement Trie', difficulty: 'Medium', topic: 'Trie', url: 'https://leetcode.com/problems/implement-trie-prefix-tree/' },
        { id: 99, title: 'Design Add and Search Words', difficulty: 'Medium', topic: 'Trie', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
        { id: 100, title: 'Word Search II', difficulty: 'Hard', topic: 'Trie', url: 'https://leetcode.com/problems/word-search-ii/' },
        
        // Backtracking
        { id: 101, title: 'Letter Combinations of Phone Number', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/' },
        { id: 102, title: 'Combinations', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/combinations/' },
        { id: 103, title: 'Permutations', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/permutations/' },
        { id: 104, title: 'Combination Sum', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/combination-sum/' },
        { id: 105, title: 'N-Queens II', difficulty: 'Hard', topic: 'Backtracking', url: 'https://leetcode.com/problems/n-queens-ii/' },
        { id: 106, title: 'Generate Parentheses', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/generate-parentheses/' },
        { id: 107, title: 'Word Search', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/word-search/' },
        
        // Divide & Conquer
        { id: 108, title: 'Convert Sorted Array to BST', difficulty: 'Easy', topic: 'Divide Conquer', url: 'https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/' },
        { id: 109, title: 'Sort List', difficulty: 'Medium', topic: 'Divide Conquer', url: 'https://leetcode.com/problems/sort-list/' },
        { id: 110, title: 'Construct Quad Tree', difficulty: 'Medium', topic: 'Divide Conquer', url: 'https://leetcode.com/problems/construct-quad-tree/' },
        { id: 111, title: 'Merge k Sorted Lists', difficulty: 'Hard', topic: 'Divide Conquer', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
        
        // Kadane's Algorithm
        { id: 112, title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Kadanes', url: 'https://leetcode.com/problems/maximum-subarray/' },
        { id: 113, title: 'Maximum Sum Circular Subarray', difficulty: 'Medium', topic: 'Kadanes', url: 'https://leetcode.com/problems/maximum-sum-circular-subarray/' },
        
        // Binary Search
        { id: 114, title: 'Search Insert Position', difficulty: 'Easy', topic: 'Binary Search', url: 'https://leetcode.com/problems/search-insert-position/' },
        { id: 115, title: 'Search a 2D Matrix', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/search-a-2d-matrix/' },
        { id: 116, title: 'Find Peak Element', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/find-peak-element/' },
        { id: 117, title: 'Search in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/search-in-rotated-sorted-array/' },
        { id: 118, title: 'Find First and Last Position', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
        { id: 119, title: 'Find Minimum in Rotated Sorted Array', difficulty: 'Medium', topic: 'Binary Search', url: 'https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/' },
        { id: 120, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', topic: 'Binary Search', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
        
        // Heap
        { id: 121, title: 'Kth Largest Element in Array', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
        { id: 122, title: 'IPO', difficulty: 'Hard', topic: 'Heap', url: 'https://leetcode.com/problems/ipo/' },
        { id: 123, title: 'Find K Pairs with Smallest Sums', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/find-k-pairs-with-smallest-sums/' },
        { id: 124, title: 'Find Median from Data Stream', difficulty: 'Hard', topic: 'Heap', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
        
        // Bit Manipulation
        { id: 125, title: 'Add Binary', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/add-binary/' },
        { id: 126, title: 'Reverse Bits', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/reverse-bits/' },
        { id: 127, title: 'Number of 1 Bits', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/number-of-1-bits/' },
        { id: 128, title: 'Single Number', difficulty: 'Easy', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number/' },
        { id: 129, title: 'Single Number II', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/single-number-ii/' },
        { id: 130, title: 'Bitwise AND of Numbers Range', difficulty: 'Medium', topic: 'Bit Manipulation', url: 'https://leetcode.com/problems/bitwise-and-of-numbers-range/' },
        
        // Math
        { id: 131, title: 'Palindrome Number', difficulty: 'Easy', topic: 'Math', url: 'https://leetcode.com/problems/palindrome-number/' },
        { id: 132, title: 'Plus One', difficulty: 'Easy', topic: 'Math', url: 'https://leetcode.com/problems/plus-one/' },
        { id: 133, title: 'Factorial Trailing Zeroes', difficulty: 'Medium', topic: 'Math', url: 'https://leetcode.com/problems/factorial-trailing-zeroes/' },
        { id: 134, title: 'Sqrt(x)', difficulty: 'Easy', topic: 'Math', url: 'https://leetcode.com/problems/sqrtx/' },
        { id: 135, title: 'Pow(x, n)', difficulty: 'Medium', topic: 'Math', url: 'https://leetcode.com/problems/powx-n/' },
        { id: 136, title: 'Max Points on a Line', difficulty: 'Hard', topic: 'Math', url: 'https://leetcode.com/problems/max-points-on-a-line/' },
        
        // 1D DP
        { id: 137, title: 'Climbing Stairs', difficulty: 'Easy', topic: '1D DP', url: 'https://leetcode.com/problems/climbing-stairs/' },
        { id: 138, title: 'House Robber', difficulty: 'Medium', topic: '1D DP', url: 'https://leetcode.com/problems/house-robber/' },
        { id: 139, title: 'Word Break', difficulty: 'Medium', topic: '1D DP', url: 'https://leetcode.com/problems/word-break/' },
        { id: 140, title: 'Coin Change', difficulty: 'Medium', topic: '1D DP', url: 'https://leetcode.com/problems/coin-change/' },
        { id: 141, title: 'Longest Increasing Subsequence', difficulty: 'Medium', topic: '1D DP', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
        
        // Multidimensional DP
        { id: 142, title: 'Triangle', difficulty: 'Medium', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/triangle/' },
        { id: 143, title: 'Minimum Path Sum', difficulty: 'Medium', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/minimum-path-sum/' },
        { id: 144, title: 'Unique Paths II', difficulty: 'Medium', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/unique-paths-ii/' },
        { id: 145, title: 'Longest Palindromic Substring', difficulty: 'Medium', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/longest-palindromic-substring/' },
        { id: 146, title: 'Interleaving String', difficulty: 'Medium', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/interleaving-string/' },
        { id: 147, title: 'Edit Distance', difficulty: 'Hard', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/edit-distance/' },
        { id: 148, title: 'Best Time to Buy and Sell Stock III', difficulty: 'Hard', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/' },
        { id: 149, title: 'Best Time to Buy and Sell Stock IV', difficulty: 'Hard', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/' },
        { id: 150, title: 'Maximal Square', difficulty: 'Medium', topic: 'Multidimensional DP', url: 'https://leetcode.com/problems/maximal-square/' },
      ]
    },
    5: {
      title: 'Google Interview Questions',
      author: 'CodeTrace',
      questions: [
        // Design
        { id: 1, title: 'LRU Cache', difficulty: 'Medium', topic: 'Design', url: 'https://leetcode.com/problems/lru-cache/' },
        { id: 2, title: 'Design Add and Search Words', difficulty: 'Medium', topic: 'Design', url: 'https://leetcode.com/problems/design-add-and-search-words-data-structure/' },
        { id: 3, title: 'Design In-Memory File System', difficulty: 'Hard', topic: 'Design', url: 'https://leetcode.com/problems/design-in-memory-file-system/' },
        { id: 4, title: 'Design Search Autocomplete System', difficulty: 'Hard', topic: 'Design', url: 'https://leetcode.com/problems/design-search-autocomplete-system/' },
        { id: 5, title: 'Design Hit Counter', difficulty: 'Medium', topic: 'Design', url: 'https://leetcode.com/problems/design-hit-counter/' },
        
        // Array & String
        { id: 6, title: 'Merge Intervals', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/merge-intervals/' },
        { id: 7, title: 'Insert Interval', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/insert-interval/' },
        { id: 8, title: 'Meeting Rooms II', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/meeting-rooms-ii/' },
        { id: 9, title: 'Trapping Rain Water', difficulty: 'Hard', topic: 'Array', url: 'https://leetcode.com/problems/trapping-rain-water/' },
        { id: 10, title: 'Container With Most Water', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/container-with-most-water/' },
        { id: 11, title: 'Next Permutation', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/next-permutation/' },
        { id: 12, title: 'Find First and Last Position', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/' },
        { id: 13, title: 'Minimum Window Substring', difficulty: 'Hard', topic: 'String', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        { id: 14, title: 'Longest Substring Without Repeating', difficulty: 'Medium', topic: 'String', url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/' },
        { id: 15, title: 'Backspace String Compare', difficulty: 'Easy', topic: 'String', url: 'https://leetcode.com/problems/backspace-string-compare/' },
        
        // Tree & Graph
        { id: 16, title: 'Number of Islands', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/number-of-islands/' },
        { id: 17, title: 'Word Ladder', difficulty: 'Hard', topic: 'Graph', url: 'https://leetcode.com/problems/word-ladder/' },
        { id: 18, title: 'Walls and Gates', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/walls-and-gates/' },
        { id: 19, title: 'Course Schedule', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/course-schedule/' },
        { id: 20, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', topic: 'Tree', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
        { id: 21, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', topic: 'Tree', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },
        { id: 22, title: 'Lowest Common Ancestor', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/' },
        { id: 23, title: 'Binary Tree Right Side View', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/binary-tree-right-side-view/' },
        { id: 24, title: 'Count Complete Tree Nodes', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/count-complete-tree-nodes/' },
        { id: 25, title: 'Validate Binary Search Tree', difficulty: 'Medium', topic: 'Tree', url: 'https://leetcode.com/problems/validate-binary-search-tree/' },
        
        // Dynamic Programming
        { id: 26, title: 'Longest Increasing Subsequence', difficulty: 'Medium', topic: 'DP', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
        { id: 27, title: 'Word Break', difficulty: 'Medium', topic: 'DP', url: 'https://leetcode.com/problems/word-break/' },
        { id: 28, title: 'Decode Ways', difficulty: 'Medium', topic: 'DP', url: 'https://leetcode.com/problems/decode-ways/' },
        { id: 29, title: 'Unique Paths', difficulty: 'Medium', topic: 'DP', url: 'https://leetcode.com/problems/unique-paths/' },
        { id: 30, title: 'Coin Change', difficulty: 'Medium', topic: 'DP', url: 'https://leetcode.com/problems/coin-change/' },
        { id: 31, title: 'Maximum Product Subarray', difficulty: 'Medium', topic: 'DP', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
        { id: 32, title: 'House Robber', difficulty: 'Medium', topic: 'DP', url: 'https://leetcode.com/problems/house-robber/' },
        { id: 33, title: 'Edit Distance', difficulty: 'Hard', topic: 'DP', url: 'https://leetcode.com/problems/edit-distance/' },
        { id: 34, title: 'Regular Expression Matching', difficulty: 'Hard', topic: 'DP', url: 'https://leetcode.com/problems/regular-expression-matching/' },
        { id: 35, title: 'Longest Valid Parentheses', difficulty: 'Hard', topic: 'DP', url: 'https://leetcode.com/problems/longest-valid-parentheses/' },
        
        // Backtracking
        { id: 36, title: 'Word Search', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/word-search/' },
        { id: 37, title: 'Letter Combinations', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/' },
        { id: 38, title: 'Generate Parentheses', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/generate-parentheses/' },
        { id: 39, title: 'Combination Sum', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/combination-sum/' },
        { id: 40, title: 'Permutations', difficulty: 'Medium', topic: 'Backtracking', url: 'https://leetcode.com/problems/permutations/' },
        
        // Heap & Sorting
        { id: 41, title: 'Find Median from Data Stream', difficulty: 'Hard', topic: 'Heap', url: 'https://leetcode.com/problems/find-median-from-data-stream/' },
        { id: 42, title: 'Kth Largest Element', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/kth-largest-element-in-an-array/' },
        { id: 43, title: 'Top K Frequent Elements', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
        { id: 44, title: 'Merge K Sorted Lists', difficulty: 'Hard', topic: 'Heap', url: 'https://leetcode.com/problems/merge-k-sorted-lists/' },
        { id: 45, title: 'K Closest Points to Origin', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/k-closest-points-to-origin/' },
        
        // Math & Others
        { id: 46, title: 'Sqrt(x)', difficulty: 'Easy', topic: 'Math', url: 'https://leetcode.com/problems/sqrtx/' },
        { id: 47, title: 'Pow(x, n)', difficulty: 'Medium', topic: 'Math', url: 'https://leetcode.com/problems/powx-n/' },
        { id: 48, title: 'Multiply Strings', difficulty: 'Medium', topic: 'Math', url: 'https://leetcode.com/problems/multiply-strings/' },
        { id: 49, title: 'Integer to English Words', difficulty: 'Hard', topic: 'Math', url: 'https://leetcode.com/problems/integer-to-english-words/' },
        { id: 50, title: 'Read N Characters Given Read4', difficulty: 'Easy', topic: 'Others', url: 'https://leetcode.com/problems/read-n-characters-given-read4/' },
      ]
    },
    6: {
      title: 'Amazon SDE Sheet',
      author: 'CodeTrace',
      isPremium: true,
      externalLink: 'https://leetcode.com/company/amazon/',
      questions: []
    },
    7: {
      title: 'Microsoft Interview Questions',
      author: 'CodeTrace',
      isPremium: true,
      externalLink: 'https://leetcode.com/company/microsoft/',
      questions: []
    },
    8: {
      title: 'Facebook (Meta) Interview Questions',
      author: 'CodeTrace',
      isPremium: true,
      externalLink: 'https://leetcode.com/company/facebook/',
      questions: []
    },
    9: {
      title: 'Apple Interview Questions',
      author: 'CodeTrace',
      isPremium: true,
      externalLink: 'https://leetcode.com/company/apple/',
      questions: []
    },
    10: {
      title: 'Netflix Interview Questions',
      author: 'CodeTrace',
      questions: [
        { id: 1, title: 'Product of Array Except Self', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/product-of-array-except-self/' },
        { id: 2, title: 'Course Schedule', difficulty: 'Medium', topic: 'Graph', url: 'https://leetcode.com/problems/course-schedule/' },
        { id: 3, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', topic: 'Binary Search', url: 'https://leetcode.com/problems/median-of-two-sorted-arrays/' },
        { id: 4, title: 'Valid Sudoku', difficulty: 'Medium', topic: 'Array', url: 'https://leetcode.com/problems/valid-sudoku/' },
        { id: 5, title: 'Minimum Window Substring', difficulty: 'Hard', topic: 'String', url: 'https://leetcode.com/problems/minimum-window-substring/' },
        { id: 6, title: 'Serialize and Deserialize Binary Tree', difficulty: 'Hard', topic: 'Tree', url: 'https://leetcode.com/problems/serialize-and-deserialize-binary-tree/' },
        { id: 7, title: 'Word Ladder', difficulty: 'Hard', topic: 'Graph', url: 'https://leetcode.com/problems/word-ladder/' },
        { id: 8, title: 'Top K Frequent Elements', difficulty: 'Medium', topic: 'Heap', url: 'https://leetcode.com/problems/top-k-frequent-elements/' },
        { id: 9, title: 'Design Twitter', difficulty: 'Medium', topic: 'Design', url: 'https://leetcode.com/problems/design-twitter/' },
        { id: 10, title: 'Regular Expression Matching', difficulty: 'Hard', topic: 'DP', url: 'https://leetcode.com/problems/regular-expression-matching/' },
      ]
    },
    11: {
      title: 'Dynamic Programming Mastery',
      author: 'LeetCode',
      questions: [
        // 1D DP - Basics
        { id: 1, title: 'Fibonacci Number', difficulty: 'Easy', topic: '1D DP Basics', url: 'https://leetcode.com/problems/fibonacci-number/' },
        { id: 2, title: 'Climbing Stairs', difficulty: 'Easy', topic: '1D DP Basics', url: 'https://leetcode.com/problems/climbing-stairs/' },
        { id: 3, title: 'Min Cost Climbing Stairs', difficulty: 'Easy', topic: '1D DP Basics', url: 'https://leetcode.com/problems/min-cost-climbing-stairs/' },
        { id: 4, title: 'N-th Tribonacci Number', difficulty: 'Easy', topic: '1D DP Basics', url: 'https://leetcode.com/problems/n-th-tribonacci-number/' },
        { id: 5, title: 'House Robber', difficulty: 'Medium', topic: '1D DP Basics', url: 'https://leetcode.com/problems/house-robber/' },
        { id: 6, title: 'House Robber II', difficulty: 'Medium', topic: '1D DP Basics', url: 'https://leetcode.com/problems/house-robber-ii/' },
        { id: 7, title: 'Delete and Earn', difficulty: 'Medium', topic: '1D DP Basics', url: 'https://leetcode.com/problems/delete-and-earn/' },
        { id: 8, title: 'Decode Ways', difficulty: 'Medium', topic: '1D DP Basics', url: 'https://leetcode.com/problems/decode-ways/' },
        { id: 9, title: 'Decode Ways II', difficulty: 'Hard', topic: '1D DP Basics', url: 'https://leetcode.com/problems/decode-ways-ii/' },
        { id: 10, title: 'Jump Game', difficulty: 'Medium', topic: '1D DP Basics', url: 'https://leetcode.com/problems/jump-game/' },
        { id: 11, title: 'Jump Game II', difficulty: 'Medium', topic: '1D DP Basics', url: 'https://leetcode.com/problems/jump-game-ii/' },
        
        // Array DP
        { id: 12, title: 'Maximum Subarray', difficulty: 'Medium', topic: 'Array DP', url: 'https://leetcode.com/problems/maximum-subarray/' },
        { id: 13, title: 'Maximum Product Subarray', difficulty: 'Medium', topic: 'Array DP', url: 'https://leetcode.com/problems/maximum-product-subarray/' },
        { id: 14, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', topic: 'Array DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/' },
        { id: 15, title: 'Best Time to Buy and Sell Stock II', difficulty: 'Medium', topic: 'Array DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/' },
        { id: 16, title: 'Best Time to Buy and Sell Stock III', difficulty: 'Hard', topic: 'Array DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/' },
        { id: 17, title: 'Best Time to Buy and Sell Stock IV', difficulty: 'Hard', topic: 'Array DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/' },
        { id: 18, title: 'Best Time to Buy and Sell Stock with Cooldown', difficulty: 'Medium', topic: 'Array DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/' },
        { id: 19, title: 'Best Time to Buy and Sell Stock with Transaction Fee', difficulty: 'Medium', topic: 'Array DP', url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/' },
        { id: 20, title: 'Longest Turbulent Subarray', difficulty: 'Medium', topic: 'Array DP', url: 'https://leetcode.com/problems/longest-turbulent-subarray/' },
        
        // String DP
        { id: 21, title: 'Longest Palindromic Substring', difficulty: 'Medium', topic: 'String DP', url: 'https://leetcode.com/problems/longest-palindromic-substring/' },
        { id: 22, title: 'Palindromic Substrings', difficulty: 'Medium', topic: 'String DP', url: 'https://leetcode.com/problems/palindromic-substrings/' },
        { id: 23, title: 'Longest Palindromic Subsequence', difficulty: 'Medium', topic: 'String DP', url: 'https://leetcode.com/problems/longest-palindromic-subsequence/' },
        { id: 24, title: 'Palindrome Partitioning II', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/palindrome-partitioning-ii/' },
        { id: 25, title: 'Longest Common Subsequence', difficulty: 'Medium', topic: 'String DP', url: 'https://leetcode.com/problems/longest-common-subsequence/' },
        { id: 26, title: 'Longest Common Substring', difficulty: 'Medium', topic: 'String DP', url: 'https://www.geeksforgeeks.org/problems/longest-common-substring1452/1' },
        { id: 27, title: 'Edit Distance', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/edit-distance/' },
        { id: 28, title: 'Delete Operation for Two Strings', difficulty: 'Medium', topic: 'String DP', url: 'https://leetcode.com/problems/delete-operation-for-two-strings/' },
        { id: 29, title: 'Minimum ASCII Delete Sum', difficulty: 'Medium', topic: 'String DP', url: 'https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/' },
        { id: 30, title: 'Shortest Common Supersequence', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/shortest-common-supersequence/' },
        { id: 31, title: 'Distinct Subsequences', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/distinct-subsequences/' },
        { id: 32, title: 'Word Break', difficulty: 'Medium', topic: 'String DP', url: 'https://leetcode.com/problems/word-break/' },
        { id: 33, title: 'Word Break II', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/word-break-ii/' },
        { id: 34, title: 'Concatenated Words', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/concatenated-words/' },
        { id: 35, title: 'Wildcard Matching', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/wildcard-matching/' },
        { id: 36, title: 'Regular Expression Matching', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/regular-expression-matching/' },
        { id: 37, title: 'Interleaving String', difficulty: 'Medium', topic: 'String DP', url: 'https://leetcode.com/problems/interleaving-string/' },
        { id: 38, title: 'Scramble String', difficulty: 'Hard', topic: 'String DP', url: 'https://leetcode.com/problems/scramble-string/' },
        
        // 2D Grid DP
        { id: 39, title: 'Unique Paths', difficulty: 'Medium', topic: '2D Grid DP', url: 'https://leetcode.com/problems/unique-paths/' },
        { id: 40, title: 'Unique Paths II', difficulty: 'Medium', topic: '2D Grid DP', url: 'https://leetcode.com/problems/unique-paths-ii/' },
        { id: 41, title: 'Unique Paths III', difficulty: 'Hard', topic: '2D Grid DP', url: 'https://leetcode.com/problems/unique-paths-iii/' },
        { id: 42, title: 'Minimum Path Sum', difficulty: 'Medium', topic: '2D Grid DP', url: 'https://leetcode.com/problems/minimum-path-sum/' },
        { id: 43, title: 'Triangle', difficulty: 'Medium', topic: '2D Grid DP', url: 'https://leetcode.com/problems/triangle/' },
        { id: 44, title: 'Minimum Falling Path Sum', difficulty: 'Medium', topic: '2D Grid DP', url: 'https://leetcode.com/problems/minimum-falling-path-sum/' },
        { id: 45, title: 'Minimum Falling Path Sum II', difficulty: 'Hard', topic: '2D Grid DP', url: 'https://leetcode.com/problems/minimum-falling-path-sum-ii/' },
        { id: 46, title: 'Cherry Pickup', difficulty: 'Hard', topic: '2D Grid DP', url: 'https://leetcode.com/problems/cherry-pickup/' },
        { id: 47, title: 'Cherry Pickup II', difficulty: 'Hard', topic: '2D Grid DP', url: 'https://leetcode.com/problems/cherry-pickup-ii/' },
        { id: 48, title: 'Dungeon Game', difficulty: 'Hard', topic: '2D Grid DP', url: 'https://leetcode.com/problems/dungeon-game/' },
        { id: 49, title: 'Maximal Square', difficulty: 'Medium', topic: '2D Grid DP', url: 'https://leetcode.com/problems/maximal-square/' },
        { id: 50, title: 'Count Square Submatrices', difficulty: 'Medium', topic: '2D Grid DP', url: 'https://leetcode.com/problems/count-square-submatrices-with-all-ones/' },
        { id: 51, title: 'Largest Plus Sign', difficulty: 'Medium', topic: '2D Grid DP', url: 'https://leetcode.com/problems/largest-plus-sign/' },
        
        // Subsequence DP
        { id: 52, title: 'Longest Increasing Subsequence', difficulty: 'Medium', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/longest-increasing-subsequence/' },
        { id: 53, title: 'Number of Longest Increasing Subsequence', difficulty: 'Medium', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/number-of-longest-increasing-subsequence/' },
        { id: 54, title: 'Longest Continuous Increasing Subsequence', difficulty: 'Easy', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/longest-continuous-increasing-subsequence/' },
        { id: 55, title: 'Longest Arithmetic Subsequence', difficulty: 'Medium', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/longest-arithmetic-subsequence/' },
        { id: 56, title: 'Longest Arithmetic Subsequence of Given Difference', difficulty: 'Medium', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/longest-arithmetic-subsequence-of-given-difference/' },
        { id: 57, title: 'Arithmetic Slices', difficulty: 'Medium', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/arithmetic-slices/' },
        { id: 58, title: 'Arithmetic Slices II', difficulty: 'Hard', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/arithmetic-slices-ii-subsequence/' },
        { id: 59, title: 'Largest Divisible Subset', difficulty: 'Medium', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/largest-divisible-subset/' },
        { id: 60, title: 'Longest String Chain', difficulty: 'Medium', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/longest-string-chain/' },
        { id: 61, title: 'Longest Bitonic Subsequence', difficulty: 'Medium', topic: 'Subsequence DP', url: 'https://www.geeksforgeeks.org/problems/longest-bitonic-subsequence0824/1' },
        { id: 62, title: 'Russian Doll Envelopes', difficulty: 'Hard', topic: 'Subsequence DP', url: 'https://leetcode.com/problems/russian-doll-envelopes/' },
        
        // Knapsack Problems
        { id: 63, title: '0/1 Knapsack', difficulty: 'Medium', topic: 'Knapsack', url: 'https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1' },
        { id: 64, title: 'Partition Equal Subset Sum', difficulty: 'Medium', topic: 'Knapsack', url: 'https://leetcode.com/problems/partition-equal-subset-sum/' },
        { id: 65, title: 'Target Sum', difficulty: 'Medium', topic: 'Knapsack', url: 'https://leetcode.com/problems/target-sum/' },
        { id: 66, title: 'Last Stone Weight II', difficulty: 'Medium', topic: 'Knapsack', url: 'https://leetcode.com/problems/last-stone-weight-ii/' },
        { id: 67, title: 'Ones and Zeroes', difficulty: 'Medium', topic: 'Knapsack', url: 'https://leetcode.com/problems/ones-and-zeroes/' },
        { id: 68, title: 'Profitable Schemes', difficulty: 'Hard', topic: 'Knapsack', url: 'https://leetcode.com/problems/profitable-schemes/' },
        { id: 69, title: 'Tallest Billboard', difficulty: 'Hard', topic: 'Knapsack', url: 'https://leetcode.com/problems/tallest-billboard/' },
        
        // Unbounded Knapsack
        { id: 70, title: 'Coin Change', difficulty: 'Medium', topic: 'Unbounded Knapsack', url: 'https://leetcode.com/problems/coin-change/' },
        { id: 71, title: 'Coin Change II', difficulty: 'Medium', topic: 'Unbounded Knapsack', url: 'https://leetcode.com/problems/coin-change-ii/' },
        { id: 72, title: 'Minimum Cost For Tickets', difficulty: 'Medium', topic: 'Unbounded Knapsack', url: 'https://leetcode.com/problems/minimum-cost-for-tickets/' },
        { id: 73, title: 'Perfect Squares', difficulty: 'Medium', topic: 'Unbounded Knapsack', url: 'https://leetcode.com/problems/perfect-squares/' },
        { id: 74, title: 'Integer Break', difficulty: 'Medium', topic: 'Unbounded Knapsack', url: 'https://leetcode.com/problems/integer-break/' },
        { id: 75, title: 'Combination Sum IV', difficulty: 'Medium', topic: 'Unbounded Knapsack', url: 'https://leetcode.com/problems/combination-sum-iv/' },
        { id: 76, title: 'Unbounded Knapsack', difficulty: 'Medium', topic: 'Unbounded Knapsack', url: 'https://www.geeksforgeeks.org/problems/knapsack-with-duplicate-items4201/1' },
        { id: 77, title: 'Rod Cutting', difficulty: 'Medium', topic: 'Unbounded Knapsack', url: 'https://www.geeksforgeeks.org/problems/rod-cutting0840/1' },
        
        // Matrix Chain Multiplication
        { id: 78, title: 'Matrix Chain Multiplication', difficulty: 'Hard', topic: 'MCM', url: 'https://www.geeksforgeeks.org/problems/matrix-chain-multiplication0303/1' },
        { id: 79, title: 'Minimum Cost Tree From Leaf Values', difficulty: 'Medium', topic: 'MCM', url: 'https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/' },
        { id: 80, title: 'Burst Balloons', difficulty: 'Hard', topic: 'MCM', url: 'https://leetcode.com/problems/burst-balloons/' },
        { id: 81, title: 'Minimum Cost to Merge Stones', difficulty: 'Hard', topic: 'MCM', url: 'https://leetcode.com/problems/minimum-cost-to-merge-stones/' },
        { id: 82, title: 'Minimum Score Triangulation of Polygon', difficulty: 'Medium', topic: 'MCM', url: 'https://leetcode.com/problems/minimum-score-triangulation-of-polygon/' },
        { id: 83, title: 'Minimum Cost to Cut a Stick', difficulty: 'Hard', topic: 'MCM', url: 'https://leetcode.com/problems/minimum-cost-to-cut-a-stick/' },
        { id: 84, title: 'Boolean Parenthesization', difficulty: 'Hard', topic: 'MCM', url: 'https://www.geeksforgeeks.org/problems/boolean-parenthesization5610/1' },
        { id: 85, title: 'Partition Array for Maximum Sum', difficulty: 'Medium', topic: 'MCM', url: 'https://leetcode.com/problems/partition-array-for-maximum-sum/' },
        
        // Partition DP
        { id: 86, title: 'Partition to K Equal Sum Subsets', difficulty: 'Medium', topic: 'Partition DP', url: 'https://leetcode.com/problems/partition-to-k-equal-sum-subsets/' },
        { id: 87, title: 'Split Array Largest Sum', difficulty: 'Hard', topic: 'Partition DP', url: 'https://leetcode.com/problems/split-array-largest-sum/' },
        { id: 88, title: 'Allocate Minimum Pages', difficulty: 'Hard', topic: 'Partition DP', url: 'https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1' },
        { id: 89, title: 'Painters Partition', difficulty: 'Hard', topic: 'Partition DP', url: 'https://www.geeksforgeeks.org/problems/the-painters-partition-problem1535/1' },
        { id: 90, title: 'Stone Game', difficulty: 'Medium', topic: 'Partition DP', url: 'https://leetcode.com/problems/stone-game/' },
        { id: 91, title: 'Stone Game II', difficulty: 'Medium', topic: 'Partition DP', url: 'https://leetcode.com/problems/stone-game-ii/' },
        { id: 92, title: 'Stone Game III', difficulty: 'Hard', topic: 'Partition DP', url: 'https://leetcode.com/problems/stone-game-iii/' },
        { id: 93, title: 'Stone Game IV', difficulty: 'Hard', topic: 'Partition DP', url: 'https://leetcode.com/problems/stone-game-iv/' },
        
        // DP on Trees
        { id: 94, title: 'House Robber III', difficulty: 'Medium', topic: 'DP on Trees', url: 'https://leetcode.com/problems/house-robber-iii/' },
        { id: 95, title: 'Binary Tree Maximum Path Sum', difficulty: 'Hard', topic: 'DP on Trees', url: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/' },
        { id: 96, title: 'Diameter of Binary Tree', difficulty: 'Easy', topic: 'DP on Trees', url: 'https://leetcode.com/problems/diameter-of-binary-tree/' },
        { id: 97, title: 'Longest Univalue Path', difficulty: 'Medium', topic: 'DP on Trees', url: 'https://leetcode.com/problems/longest-univalue-path/' },
        { id: 98, title: 'Binary Tree Cameras', difficulty: 'Hard', topic: 'DP on Trees', url: 'https://leetcode.com/problems/binary-tree-cameras/' },
        { id: 99, title: 'Maximum Product of Splitted Binary Tree', difficulty: 'Medium', topic: 'DP on Trees', url: 'https://leetcode.com/problems/maximum-product-of-splitted-binary-tree/' },
        { id: 100, title: 'Tree Distance Sum', difficulty: 'Hard', topic: 'DP on Trees', url: 'https://www.geeksforgeeks.org/problems/maximum-path-sum/1' },
        
        // DP with Bitmask
        { id: 101, title: 'Travelling Salesman Problem', difficulty: 'Hard', topic: 'Bitmask DP', url: 'https://www.geeksforgeeks.org/problems/travelling-salesman-problem2732/1' },
        { id: 102, title: 'Shortest Path Visiting All Nodes', difficulty: 'Hard', topic: 'Bitmask DP', url: 'https://leetcode.com/problems/shortest-path-visiting-all-nodes/' },
        { id: 103, title: 'Fair Distribution of Cookies', difficulty: 'Medium', topic: 'Bitmask DP', url: 'https://leetcode.com/problems/fair-distribution-of-cookies/' },
        { id: 104, title: 'Partition to K Equal Sum Subsets', difficulty: 'Medium', topic: 'Bitmask DP', url: 'https://leetcode.com/problems/partition-to-k-equal-sum-subsets/' },
        { id: 105, title: 'Find the Shortest Superstring', difficulty: 'Hard', topic: 'Bitmask DP', url: 'https://leetcode.com/problems/find-the-shortest-superstring/' },
        { id: 106, title: 'Maximum Students Taking Exam', difficulty: 'Hard', topic: 'Bitmask DP', url: 'https://leetcode.com/problems/maximum-students-taking-exam/' },
        { id: 107, title: 'Number of Ways to Wear Different Hats', difficulty: 'Hard', topic: 'Bitmask DP', url: 'https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/' },
        { id: 108, title: 'Minimum Number of Work Sessions', difficulty: 'Medium', topic: 'Bitmask DP', url: 'https://leetcode.com/problems/minimum-number-of-work-sessions-to-finish-the-tasks/' },
        
        // Digit DP
        { id: 109, title: 'Count Numbers with Unique Digits', difficulty: 'Medium', topic: 'Digit DP', url: 'https://leetcode.com/problems/count-numbers-with-unique-digits/' },
        { id: 110, title: 'Numbers At Most N Given Digit Set', difficulty: 'Hard', topic: 'Digit DP', url: 'https://leetcode.com/problems/numbers-at-most-n-given-digit-set/' },
        { id: 111, title: 'Number of Digit One', difficulty: 'Hard', topic: 'Digit DP', url: 'https://leetcode.com/problems/number-of-digit-one/' },
        { id: 112, title: 'Count Special Integers', difficulty: 'Hard', topic: 'Digit DP', url: 'https://leetcode.com/problems/count-special-integers/' },
        { id: 113, title: 'Numbers With Repeated Digits', difficulty: 'Hard', topic: 'Digit DP', url: 'https://leetcode.com/problems/numbers-with-repeated-digits/' },
        
        // State Machine DP
        { id: 114, title: 'Count All Valid Pickup and Delivery Options', difficulty: 'Hard', topic: 'State Machine DP', url: 'https://leetcode.com/problems/count-all-valid-pickup-and-delivery-options/' },
        { id: 115, title: 'Minimum Swaps To Make Sequences Increasing', difficulty: 'Hard', topic: 'State Machine DP', url: 'https://leetcode.com/problems/minimum-swaps-to-make-sequences-increasing/' },
        { id: 116, title: 'Maximum Alternating Subsequence Sum', difficulty: 'Medium', topic: 'State Machine DP', url: 'https://leetcode.com/problems/maximum-alternating-subsequence-sum/' },
        { id: 117, title: 'Build Array Where You Can Find Maximum K', difficulty: 'Hard', topic: 'State Machine DP', url: 'https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/' },
        
        // Probability DP
        { id: 118, title: 'Soup Servings', difficulty: 'Medium', topic: 'Probability DP', url: 'https://leetcode.com/problems/soup-servings/' },
        { id: 119, title: 'Knight Probability in Chessboard', difficulty: 'Medium', topic: 'Probability DP', url: 'https://leetcode.com/problems/knight-probability-in-chessboard/' },
        { id: 120, title: 'New 21 Game', difficulty: 'Medium', topic: 'Probability DP', url: 'https://leetcode.com/problems/new-21-game/' },
        { id: 121, title: 'Dice Roll Simulation', difficulty: 'Hard', topic: 'Probability DP', url: 'https://leetcode.com/problems/dice-roll-simulation/' },
        
        // Game Theory DP
        { id: 122, title: 'Nim Game', difficulty: 'Easy', topic: 'Game Theory DP', url: 'https://leetcode.com/problems/nim-game/' },
        { id: 123, title: 'Can I Win', difficulty: 'Medium', topic: 'Game Theory DP', url: 'https://leetcode.com/problems/can-i-win/' },
        { id: 124, title: 'Predict the Winner', difficulty: 'Medium', topic: 'Game Theory DP', url: 'https://leetcode.com/problems/predict-the-winner/' },
        { id: 125, title: 'Flip Game II', difficulty: 'Medium', topic: 'Game Theory DP', url: 'https://leetcode.com/problems/flip-game-ii/' },
        { id: 126, title: 'Cat and Mouse', difficulty: 'Hard', topic: 'Game Theory DP', url: 'https://leetcode.com/problems/cat-and-mouse/' },
        { id: 127, title: 'Stone Game V', difficulty: 'Hard', topic: 'Game Theory DP', url: 'https://leetcode.com/problems/stone-game-v/' },
        { id: 128, title: 'Stone Game VI', difficulty: 'Medium', topic: 'Game Theory DP', url: 'https://leetcode.com/problems/stone-game-vi/' },
        { id: 129, title: 'Stone Game VII', difficulty: 'Medium', topic: 'Game Theory DP', url: 'https://leetcode.com/problems/stone-game-vii/' },
        
        // Counting DP
        { id: 130, title: 'Unique Binary Search Trees', difficulty: 'Medium', topic: 'Counting DP', url: 'https://leetcode.com/problems/unique-binary-search-trees/' },
        { id: 131, title: 'Unique Binary Search Trees II', difficulty: 'Medium', topic: 'Counting DP', url: 'https://leetcode.com/problems/unique-binary-search-trees-ii/' },
        { id: 132, title: 'Count Different Palindromic Subsequences', difficulty: 'Hard', topic: 'Counting DP', url: 'https://leetcode.com/problems/count-different-palindromic-subsequences/' },
        { id: 133, title: 'Count Sorted Vowel Strings', difficulty: 'Medium', topic: 'Counting DP', url: 'https://leetcode.com/problems/count-sorted-vowel-strings/' },
        { id: 134, title: 'Count Number of Teams', difficulty: 'Medium', topic: 'Counting DP', url: 'https://leetcode.com/problems/count-number-of-teams/' },
        { id: 135, title: 'Number of Ways to Stay in Same Place', difficulty: 'Hard', topic: 'Counting DP', url: 'https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/' },
        { id: 136, title: 'Count Vowels Permutation', difficulty: 'Hard', topic: 'Counting DP', url: 'https://leetcode.com/problems/count-vowels-permutation/' },
        { id: 137, title: 'Number of Ways to Form a Target', difficulty: 'Hard', topic: 'Counting DP', url: 'https://leetcode.com/problems/number-of-ways-to-form-a-target-string-given-a-dictionary/' },
        
        // DP Optimization Techniques
        { id: 138, title: 'Maximal Rectangle', difficulty: 'Hard', topic: 'DP Optimization', url: 'https://leetcode.com/problems/maximal-rectangle/' },
        { id: 139, title: 'Maximum Sum Rectangle', difficulty: 'Hard', topic: 'DP Optimization', url: 'https://www.geeksforgeeks.org/problems/maximum-sum-rectangle2948/1' },
        { id: 140, title: 'Largest Rectangle in Histogram', difficulty: 'Hard', topic: 'DP Optimization', url: 'https://leetcode.com/problems/largest-rectangle-in-histogram/' },
        { id: 141, title: 'Max Sum of Rectangle No Larger Than K', difficulty: 'Hard', topic: 'DP Optimization', url: 'https://leetcode.com/problems/max-sum-of-rectangle-no-larger-than-k/' },
        { id: 142, title: 'Sliding Window Maximum', difficulty: 'Hard', topic: 'DP Optimization', url: 'https://leetcode.com/problems/sliding-window-maximum/' },
        { id: 143, title: 'Range Sum Query 2D - Mutable', difficulty: 'Hard', topic: 'DP Optimization', url: 'https://leetcode.com/problems/range-sum-query-2d-mutable/' },
        
        // Advanced DP
        { id: 144, title: 'Longest Valid Parentheses', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/longest-valid-parentheses/' },
        { id: 145, title: 'Minimum Insertion Steps to Make a String Palindrome', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/' },
        { id: 146, title: 'Count All Possible Routes', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/count-all-possible-routes/' },
        { id: 147, title: 'Minimum Difficulty of a Job Schedule', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/minimum-difficulty-of-a-job-schedule/' },
        { id: 148, title: 'Number of Music Playlists', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/number-of-music-playlists/' },
        { id: 149, title: 'Freedom Trail', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/freedom-trail/' },
        { id: 150, title: 'Frog Jump', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/frog-jump/' },
        { id: 151, title: 'Create Maximum Number', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/create-maximum-number/' },
        { id: 152, title: 'Super Egg Drop', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/super-egg-drop/' },
        { id: 153, title: 'Campus Bikes II', difficulty: 'Medium', topic: 'Advanced DP', url: 'https://leetcode.com/problems/campus-bikes-ii/' },
        { id: 154, title: 'Strange Printer', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/strange-printer/' },
        { id: 155, title: 'Remove Boxes', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/remove-boxes/' },
        { id: 156, title: 'Guess Number Higher or Lower II', difficulty: 'Medium', topic: 'Advanced DP', url: 'https://leetcode.com/problems/guess-number-higher-or-lower-ii/' },
        { id: 157, title: 'Minimum Number of Refueling Stops', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/minimum-number-of-refueling-stops/' },
        { id: 158, title: 'Reconstruct Itinerary', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/reconstruct-itinerary/' },
        { id: 159, title: 'Shortest Path to Get All Keys', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/shortest-path-to-get-all-keys/' },
        { id: 160, title: 'Minimum Cost to Make Array Equal', difficulty: 'Hard', topic: 'Advanced DP', url: 'https://leetcode.com/problems/minimum-cost-to-make-array-equal/' },
        
        // DP with Data Structures
        { id: 161, title: 'Longest Increasing Path in a Matrix', difficulty: 'Hard', topic: 'DP with DS', url: 'https://leetcode.com/problems/longest-increasing-path-in-a-matrix/' },
        { id: 162, title: 'Count of Range Sum', difficulty: 'Hard', topic: 'DP with DS', url: 'https://leetcode.com/problems/count-of-range-sum/' },
        { id: 163, title: 'Reverse Pairs', difficulty: 'Hard', topic: 'DP with DS', url: 'https://leetcode.com/problems/reverse-pairs/' },
        { id: 164, title: 'Russian Doll Envelopes', difficulty: 'Hard', topic: 'DP with DS', url: 'https://leetcode.com/problems/russian-doll-envelopes/' },
        { id: 165, title: 'Number of Longest Increasing Subsequence', difficulty: 'Medium', topic: 'DP with DS', url: 'https://leetcode.com/problems/number-of-longest-increasing-subsequence/' },
        
        // DP with Graph
        { id: 166, title: 'Cheapest Flights Within K Stops', difficulty: 'Medium', topic: 'DP with Graph', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' },
        { id: 167, title: 'Minimum Cost to Reach City', difficulty: 'Medium', topic: 'DP with Graph', url: 'https://leetcode.com/problems/minimum-cost-to-reach-destination-in-time/' },
        { id: 168, title: 'Number of Ways to Arrive at Destination', difficulty: 'Medium', topic: 'DP with Graph', url: 'https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/' },
        { id: 169, title: 'Path with Maximum Probability', difficulty: 'Medium', topic: 'DP with Graph', url: 'https://leetcode.com/problems/path-with-maximum-probability/' },
        { id: 170, title: 'Find the City With Smallest Number of Neighbors', difficulty: 'Medium', topic: 'DP with Graph', url: 'https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/' },
        
        // Miscellaneous DP
        { id: 171, title: 'Ugly Number II', difficulty: 'Medium', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/ugly-number-ii/' },
        { id: 172, title: 'Super Ugly Number', difficulty: 'Medium', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/super-ugly-number/' },
        { id: 173, title: 'Count Different Palindromic Subsequences', difficulty: 'Hard', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/count-different-palindromic-subsequences/' },
        { id: 174, title: 'Length of Longest Fibonacci Subsequence', difficulty: 'Medium', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/length-of-longest-fibonacci-subsequence/' },
        { id: 175, title: 'Maximum Length of Pair Chain', difficulty: 'Medium', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/maximum-length-of-pair-chain/' },
        { id: 176, title: 'Wiggle Subsequence', difficulty: 'Medium', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/wiggle-subsequence/' },
        { id: 177, title: 'Minimum Number of Taps', difficulty: 'Hard', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/' },
        { id: 178, title: 'Video Stitching', difficulty: 'Medium', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/video-stitching/' },
        { id: 179, title: 'Pizza With 3n Slices', difficulty: 'Hard', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/pizza-with-3n-slices/' },
        { id: 180, title: 'Reducing Dishes', difficulty: 'Hard', topic: 'Miscellaneous DP', url: 'https://leetcode.com/problems/reducing-dishes/' },
      ]
    },
  }

  const currentSheet = sheetId ? sheetsData[sheetId] : null

  // Auto-redirect premium sheets to LeetCode
  useEffect(() => {
    if (currentSheet && currentSheet.isPremium && currentSheet.externalLink) {
      const timer = setTimeout(() => {
        window.open(currentSheet.externalLink, '_blank')
        navigate('/explore')
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [currentSheet, navigate])

  useEffect(() => {
    // Load completed questions from localStorage
    const saved = localStorage.getItem(`completed_${sheetId}`)
    if (saved) {
      setCompletedQuestions(JSON.parse(saved))
    }
  }, [sheetId])

  const toggleQuestionComplete = (questionId) => {
    let updated
    if (completedQuestions.includes(questionId)) {
      updated = completedQuestions.filter(id => id !== questionId)
    } else {
      updated = [...completedQuestions, questionId]
    }
    setCompletedQuestions(updated)
    localStorage.setItem(`completed_${sheetId}`, JSON.stringify(updated))
  }

  const isCompleted = (questionId) => completedQuestions.includes(questionId)

  const toggleTopic = (topic) => {
    setExpandedTopics(prev => ({
      ...prev,
      [topic]: !prev[topic]
    }))
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return '#22c55e'
      case 'Medium': return '#ff8a00'
      case 'Hard': return '#ef4444'
      default: return 'var(--text)'
    }
  }

  const filteredQuestions = currentSheet ? currentSheet.questions.filter(q => {
    const difficultyMatch = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty
    const statusMatch = selectedStatus === 'all' || 
      (selectedStatus === 'completed' && isCompleted(q.id)) ||
      (selectedStatus === 'pending' && !isCompleted(q.id))
    return difficultyMatch && statusMatch
  }) : []

  // Group questions by topic
  const questionsByTopic = {}
  filteredQuestions.forEach(question => {
    if (!questionsByTopic[question.topic]) {
      questionsByTopic[question.topic] = []
    }
    questionsByTopic[question.topic].push(question)
  })

  const stats = currentSheet ? {
    total: currentSheet.questions.length,
    completed: completedQuestions.length,
    easy: currentSheet.questions.filter(q => q.difficulty === 'Easy').length,
    medium: currentSheet.questions.filter(q => q.difficulty === 'Medium').length,
    hard: currentSheet.questions.filter(q => q.difficulty === 'Hard').length,
  } : null

  if (!sheetId || !currentSheet) {
    return (
      <div className="question-tracker">
        <div className="empty-state">
          <AiOutlineCode className="empty-icon" />
          <h2>No Sheet Selected</h2>
          <p>Please select a sheet from the Explore Sheets page to start tracking questions.</p>
          <button className="explore-btn" onClick={() => navigate('/explore')}>
            Go to Explore Sheets
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="question-tracker">
      {/* Header */}
      <div className="tracker-header">
        <button className="back-btn" onClick={() => navigate('/explore')}>
          <BsArrowLeft /> Back to Sheets
        </button>
        <div className="tracker-title-section">
          <h1 className="tracker-title">{currentSheet.title}</h1>
          <p className="tracker-author">by {currentSheet.author}</p>
        </div>
      </div>

      {/* Premium Sheet Message */}
      {currentSheet.isPremium && (
        <div className="premium-sheet-notice">
          <div className="premium-icon">🔒</div>
          <div className="premium-content">
            <h3>Premium Company Sheet</h3>
            <p>Redirecting you to LeetCode for the full question list...</p>
            <a 
              href={currentSheet.externalLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="premium-link-btn"
            >
              View on LeetCode Now <FiExternalLink />
            </a>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      {!currentSheet.isPremium && (
      <>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#6366f1' }}>
            <AiOutlineCode />
          </div>
          <div className="stat-content">
            <p className="stat-label">Total Questions</p>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e' }}>
            <AiOutlineCheckCircle />
          </div>
          <div className="stat-content">
            <p className="stat-label">Completed</p>
            <p className="stat-value">{stats.completed}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(255, 138, 0, 0.1)', color: '#ff8a00' }}>
            <AiOutlineClockCircle />
          </div>
          <div className="stat-content">
            <p className="stat-label">In Progress</p>
            <p className="stat-value">{stats.total - stats.completed}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: 'rgba(147, 51, 234, 0.1)', color: '#9333ea' }}>
            <BsCheckCircleFill />
          </div>
          <div className="stat-content">
            <p className="stat-label">Progress</p>
            <p className="stat-value">{Math.round((stats.completed / stats.total) * 100)}%</p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-section">
        <div className="progress-header">
          <span>Overall Progress</span>
          <span>{stats.completed}/{stats.total} Questions</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(stats.completed / stats.total) * 100}%` }}
          ></div>
        </div>
        <div className="difficulty-breakdown">
          <div className="difficulty-item">
            <span className="diff-dot" style={{ background: '#22c55e' }}></span>
            <span>Easy: {stats.easy}</span>
          </div>
          <div className="difficulty-item">
            <span className="diff-dot" style={{ background: '#ff8a00' }}></span>
            <span>Medium: {stats.medium}</span>
          </div>
          <div className="difficulty-item">
            <span className="diff-dot" style={{ background: '#ef4444' }}></span>
            <span>Hard: {stats.hard}</span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Difficulty</label>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${selectedDifficulty === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${selectedDifficulty === 'Easy' ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty('Easy')}
            >
              Easy
            </button>
            <button 
              className={`filter-btn ${selectedDifficulty === 'Medium' ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty('Medium')}
            >
              Medium
            </button>
            <button 
              className={`filter-btn ${selectedDifficulty === 'Hard' ? 'active' : ''}`}
              onClick={() => setSelectedDifficulty('Hard')}
            >
              Hard
            </button>
          </div>
        </div>
        <div className="filter-group">
          <label>Status</label>
          <div className="filter-buttons">
            <button 
              className={`filter-btn ${selectedStatus === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedStatus('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${selectedStatus === 'completed' ? 'active' : ''}`}
              onClick={() => setSelectedStatus('completed')}
            >
              Completed
            </button>
            <button 
              className={`filter-btn ${selectedStatus === 'pending' ? 'active' : ''}`}
              onClick={() => setSelectedStatus('pending')}
            >
              Pending
            </button>
          </div>
        </div>
      </div>
      </>
      )}

      {/* Questions List by Topic */}
      {!currentSheet.isPremium && (
      <div className="questions-list">
        {Object.keys(questionsByTopic).length > 0 ? (
          Object.entries(questionsByTopic).map(([topic, questions]) => {
            const topicCompleted = questions.filter(q => isCompleted(q.id)).length
            const topicTotal = questions.length
            const isExpanded = expandedTopics[topic]

            return (
              <div key={topic} className="topic-section">
                <div className="topic-header" onClick={() => toggleTopic(topic)}>
                  <div className="topic-title-group">
                    {isExpanded ? <BsChevronUp className="topic-arrow" /> : <BsChevronDown className="topic-arrow" />}
                    <h2 className="topic-title">{topic}</h2>
                    <span className="topic-count">
                      {topicCompleted}/{topicTotal} completed
                    </span>
                  </div>
                  <div className="topic-progress-mini">
                    <div 
                      className="topic-progress-fill"
                      style={{ width: `${(topicCompleted / topicTotal) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                {isExpanded && (
                  <div className="topic-questions">
                    {questions.map((question, index) => (
                      <div 
                        key={question.id} 
                        className={`question-item ${isCompleted(question.id) ? 'completed' : ''}`}
                      >
                        <div className="question-checkbox" onClick={() => toggleQuestionComplete(question.id)}>
                          {isCompleted(question.id) ? (
                            <BsCheckCircleFill className="check-icon completed" />
                          ) : (
                            <BsCircle className="check-icon" />
                          )}
                        </div>
                        <div className="question-number">{question.id}</div>
                        <div className="question-info">
                          <h3 className="question-title">{question.title}</h3>
                          <div className="question-meta">
                            <span 
                              className="question-difficulty" 
                              style={{ color: getDifficultyColor(question.difficulty) }}
                            >
                              {question.difficulty}
                            </span>
                          </div>
                        </div>
                        <a 
                          href={question.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="solve-btn"
                        >
                          Solve <FiExternalLink />
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )
          })
        ) : (
          <div className="no-results">
            <p>No questions match your filters</p>
          </div>
        )}
      </div>
      )}
    </div>
  )
}
