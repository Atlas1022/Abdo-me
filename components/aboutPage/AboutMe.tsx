import MyInfo from "../MyInfo"

export default function AboutMe() {
  return (
    <div className="px-12 py-10">
      <article className="prose max-w-none prose-h2:mb-2.5 prose-h2:text-[1.6rem] prose-p:text-2xl prose-p:leading-[1.65]">
        <p>
          AI powered & Full Stack Developer  with 7+ years of experience building scalable SaaS platforms, AI applications, and cloud-based systems.
        </p>
        <p>
          I have strong experience with JavaSript, React, TypeScript, Next.js, Node.js, Express, Python,  FastAPI, Django REST APIs, PostgreSQL,  MongoDB and OpenAI API, Vercel and AWS.
I focus on writing clean, reliable, and easy-to-maintain code. I can handle the full development process, from system design and backend development to AI integration, frontend development, deployment, and performance improvements.
My goal is to build practical and reliable software that solves real business problems, works well at scale, and provides real value to clients and users.
        </p>
      </article>

      <ul className="grid grid-cols-1 mt-6 location sm:grid-cols-2 gap-y-2">
        <MyInfo field="residence" value="Egypt" />
        <MyInfo field="address" value="Giza, Giza, Egypt" />
        <MyInfo field="email" value="dolynster@gmail.com" />
        <MyInfo field="freelance" value="Available" />
      </ul>
    </div>
  )
}
