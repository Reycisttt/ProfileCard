import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans min-h-screen p-8 sm:p-12 flex flex-col items-center justify-center gap-12 text-center sm:text-left">
      
      <div className="flex flex-col items-center sm:items-start gap-6 max-w-xl">
        
        <Image
          src="/profile.jpg"
          alt="Profile Picture"
          width={150}
          height={150}
          className="rounded-full object-cover border-4 border-gray-200 dark:border-gray-700"
        />
        
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">John Rey Garcia</h1>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-300">
            I'm a full-stack developer with a passion for building beautiful web apps using Next.js and Tailwind CSS.
          </p>
        </div>

        <div className="flex gap-4 flex-wrap justify-center sm:justify-start mt-4">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium px-4 py-2 rounded-full transition-colors text-sm md:text-base"
          >
            Twitter
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-900 text-white font-medium px-4 py-2 rounded-full transition-colors text-sm md:text-base"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-4 py-2 rounded-full transition-colors text-sm md:text-base"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
