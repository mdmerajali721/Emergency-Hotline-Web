
**Question & Answer**

 1. **What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?**

    getElementById          : এটি নির্দিষ্ট id দিয়ে একটি মাত্র element সিলেক্ট করে।

    getElementsByClassName  : এটি নির্দিষ্ট className দিয়ে একাধিক element সিলেক্ট করে।

    querySelector           : এটি CSS সিলেক্টরের মতো কাজ করে এবং যেকোনো id, class, tag ইত্যাদি দিয়ে প্রথম element সিলেক্ট করে।

    querySelectorAll        : এটিও CSS সিলেক্টরের মতো কাজ করে। তবে নির্দিষ্ট selector অনুযায়ী সব element সিলেক্ট করে।


2. **How do you create and insert a new element into the DOM?**

    DOM এ নতুন element যেভাবে insert করা হয়ঃ

          i. প্রথমত নতুন element তৈরি করতে হবে।

         ii. দ্বিতীয়ত তাতে Content/Attribute যোগ করতে হবে।

        iii. পরিশেষে appendChild(), prepend() ইত্যাদি ব্যবহার করে DOM-এ Insert করতে হবে।


3. **What is Event Bubbling and how does it work?**

    Event Bubbling হলো এমন প্রক্রিয়া যেখানে ভেতরের child element-এ কোনো ইভেন্ট ঘটলে তা ধাপে ধাপে বাইরের parent element পর্যন্ত চলে যায়।

    ধরি, একটি button-এর ভেতরে div আছে। এখন button-এ ক্লিক করলে শুধু button নয়, div-এর ইভেন্টও কাজ করে।


4. **What is Event Delegation in JavaScript? Why is it useful?**

    Event Delegation হলো Parent element-এর মাধ্যমে child element-এর ইভেন্ট পরিচালনা করা।

    Event Delegation অনেক কার্যকর কারণ এটি কোড কমায়, ডাইনামিক elements কে সহজে handle করে এবং মেমোরি বাঁচায়।


5. **What is the difference between preventDefault() and stopPropagation() methods?**

    preventDefault()  : এটি ব্রাউজারের ডিফল্ট আচরণ বন্ধ করে। যেমন, link follow বা form submit করা বন্ধ করে।

    stopPropagation() : এটি ইভেন্টের Bubbling বা Capturing বন্ধ করে অর্থাৎ parent element-এ পৌঁছায় না। যেমন child element-এ click করলে parent event পৌঁছায় না।