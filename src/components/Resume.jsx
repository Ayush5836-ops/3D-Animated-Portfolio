export default function Resume() {
  const FILE_ID = "1rYeGwvaPJ-G94Hsch-nepRWiGA2Ez6uH";

  return (
    <section id="resume" className="section bg-slate-800 text-gray-200">
      <h2 className="text-3xl font-bold mb-10 text-center text-accent">
        Resume
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* Resume Preview */}
        <div className="bg-slate-700 rounded-xl shadow-2xl overflow-hidden max-w-md mx-auto md:mx-0">
          <iframe
            src={`https://drive.google.com/file/d/${FILE_ID}/preview`}
            title="Resume Preview"
            className="w-full h-[320px] bg-white rounded-xl"
          />
        </div>

        {/* Text + Buttons */}
        <div className="flex flex-col gap-6">
          <p className="text-lg text-gray-300">
            View or download my resume to learn more about my skills,
            projects, and experience.
          </p>

          <div className="flex gap-4">
            {/* View */}
            <a
              href={`https://drive.google.com/file/d/${FILE_ID}/view`}
              target="_blank"
              rel="noreferrer"
              className="
                px-6 py-2 rounded-lg
                border border-accent
                text-accent
                hover:bg-accent hover:text-black
                transition
              "
            >
              View Resume
            </a>

            {/* Download */}
            <a
              href={`https://drive.google.com/uc?export=download&id=${FILE_ID}`}
              className="
                px-6 py-2 rounded-lg
                bg-accent text-black
                hover:opacity-90
                transition
              "
            >
              Download Resume
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
