const item = (name, mark, note, accent) => ({ name, mark, note, accent });
export const techGroups = {
  Frontend: [
    item('HTML5','▰','Semantic, accessible structure','#e34f26'),
    item('CSS3','◆','Responsive layouts and polished interfaces','#1572b6'),
    item('JavaScript','JS','Interactive and dependable web experiences','#f7df1e'),
    item('TypeScript','TS','Safer, easier-to-maintain applications','#3178c6'),
    item('React','⚛','Reusable components and modern interfaces','#61dafb'),
    item('Next.js','N','Fast, production-ready web applications','#ffffff'),
    item('Tailwind CSS','≈','Consistent and efficient UI systems','#06b6d4'),
    item('Framer Motion','F','Smooth, purposeful motion design','#d946ef'),
    item('Redux','◉','Predictable application state','#764abc'),
    item('Vite','V','Fast development and optimized builds','#a855f7'),
    item('Three.js','△','Interactive 3D web experiences','#ffffff')
  ],
  Backend: [
    item('Node.js','⬡','Reliable server-side applications','#5fa04e'),
    item('Express.js','EX','Clean REST services and business logic','#ffffff'),
    item('REST APIs','API','Connecting products and external services','#38bdf8'),
    item('JWT','JWT','Secure authentication flows','#d946ef'),
    item('Socket.IO','IO','Real-time product features','#ffffff')
  ],
  Database: [
    item('MongoDB','◒','Flexible data structures for modern products','#47a248'),
    item('MySQL','SQL','Structured relational data','#4479a1'),
    item('Firebase','▲','Real-time services and rapid integration','#ffca28')
  ],
  Tools: [
    item('Git','◇','Version control and safer collaboration','#f05032'),
    item('GitHub','●','Source management and deployment workflows','#ffffff'),
    item('VS Code','⌁','Efficient development environment','#23a8f2'),
    item('Figma','F','Interface planning and design handoff','#a259ff'),
    item('Postman','◒','API testing and validation','#ff6c37'),
    item('Netlify','N','Reliable web deployment','#00c7b7'),
    item('Vercel','▲','Fast frontend hosting','#ffffff'),
    item('Cloudinary','☁','Optimized media delivery','#3448c5'),
    item('npm','npm','Package and dependency workflow','#cb3837')
  ]
};
