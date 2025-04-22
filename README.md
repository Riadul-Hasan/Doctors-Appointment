# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

<!-- Question and answers -->

1. What is useState?
   ans: useState is a react hook that store a current state value and whenever state changes its updates and re-render everything. Its one time use hook for each components.
2. What is the purpose of useEffect in React?
   ans: Its handles side effects occurances like API calls, DOM Manipulation etc purpose.
3. What is a custom hook in React?
   ans: Its an user made state logic that reduce duplicate code occurance.
4. Difference between controlled and uncontrolled components? Which one is better?
   ans: In controlled components form data are managed by React state on the other hand uncontrolled components handled by DOM directly. Controlled are updates on onChange etc but uncontrolled are managed by ref.current command.
5. Tell us something about useFormStatus() (explore and explain)
   ans: Its a new React Hook which show loading indicators when form is submitted and then disable the submit button and so on.
