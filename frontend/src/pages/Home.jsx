import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <>
      <section className="hero min-h-[60vh] bg-base-200 rounded-box">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold">Track your PS2 progress</h1>
            <p className="py-6 text-base-content/70">
              Create your library, mark objectives, and soon upload your Memory Cards to detect milestones.
            </p>
            <div className="flex justify-center gap-3">
              <Link to="/register" className="btn btn-primary">Create Account</Link>
              <Link to="/memcard" className="btn btn-secondary">Try Memory Card</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4 mt-8">
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h3 className="card-title">Library</h3>
            <p>Add your games, update status and completion %.</p>
          </div>
        </div>
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h3 className="card-title">Checkpoints</h3>
            <p>Create custom goals for each game.</p>
          </div>
        </div>
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <h3 className="card-title">Memory Card</h3>
            <p>Upload and read save metadata (coming soon).</p>
          </div>
        </div>
      </section>
    </>
  )
}