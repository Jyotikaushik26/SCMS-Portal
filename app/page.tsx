import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-700">
        <h1 className="text-2xl font-bold text-indigo-400">
          SCMS Portal
        </h1>

        <div className="space-x-4">
          <Link
            href="/login"
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition"
          >
            Login
          </Link>
        </div>
      </nav>


      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">

        <h2 className="text-5xl font-extrabold mb-6 leading-tight">
          Student Complaint <br />
          <span className="text-indigo-400">Management System</span>
        </h2>

        <p className="max-w-2xl text-slate-300 text-lg mb-10">
          A smart digital platform where students can submit complaints regarding
          academics, hostel, transport, cafeteria, or technical issues and track
          their resolution status easily.
        </p>

        <div className="flex gap-4 flex-wrap justify-center">
          <Link
            href="/login"
            className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition font-semibold"
          >
            Submit Complaint
          </Link>

          <Link
            href="/dashboard/my-complaints"

            className="px-8 py-3 rounded-xl border border-slate-500 hover:border-indigo-400 hover:text-indigo-400 transition"
          >
            View Portal
          </Link>
        </div>
      </section>


      {/* Features */}
      <section className="px-8 pb-24">
        <h3 className="text-3xl font-bold text-center mb-14 text-indigo-400">
          Portal Features
        </h3>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* Card 1 */}
          <div className="bg-slate-800 p-7 rounded-2xl shadow-lg hover:scale-105 transition">
            <h4 className="text-xl font-semibold mb-3">Easy Complaint Submission</h4>
            <p className="text-slate-300">
              Students can quickly submit complaints through a simple form in less than a minute.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-800 p-7 rounded-2xl shadow-lg hover:scale-105 transition">
            <h4 className="text-xl font-semibold mb-3">Track Complaint Status</h4>
            <p className="text-slate-300">
              Students can check whether their complaint is Pending, In Progress or Resolved.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-800 p-7 rounded-2xl shadow-lg hover:scale-105 transition">
            <h4 className="text-xl font-semibold mb-3">Admin Management</h4>
            <p className="text-slate-300">
              Admin panel allows authorities to manage and resolve student issues efficiently.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
