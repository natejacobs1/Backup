import {usePuterStore} from "~/lib/puter";
import {useEffect, useRef} from "react";
import {useLocation, useNavigate} from "react-router";

export const meta = () => ([
  { title: 'Resumind | Auth' },
  { name: 'description', content: 'Log into your account' },
])

const Auth = () => {
  const { isLoading, auth, puterReady } = usePuterStore();
  const location = useLocation();
  const navigate = useNavigate();
  const hasRedirected = useRef(false);
  
  // Extract next parameter from URL, default to '/' if not provided
  const next = new URLSearchParams(location.search).get('next') || '/';

  useEffect(() => {
    // Only redirect once to prevent infinite loops and wait for puter to be ready
    if(auth.isAuthenticated && !isLoading && puterReady && !hasRedirected.current) {
      hasRedirected.current = true;
      console.log('User authenticated, redirecting to:', next);
      navigate(next, { replace: true });
    }
  }, [auth.isAuthenticated, isLoading, puterReady, next, navigate])

  return (
    <main className="bg-slate-900 min-h-screen flex items-center justify-center">
      <div className="gradient-border shadow-lg">
        <section className="flex flex-col gap-8 bg-slate-800 rounded-xl p-10 border border-slate-700">
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="text-white">Welcome</h1>
            <h2 className="text-gray-300">Log In to Continue Your Job Journey</h2>
          </div>
          <div>
            {isLoading ? (
              <button className="auth-button animate-pulse">
                <p>Signing you in...</p>
              </button>
            ) : (
              <>
                {auth.isAuthenticated ? (
                  <button className="auth-button" onClick={auth.signOut}>
                    <p>Log Out</p>
                  </button>
                ) : (
                  <button className="auth-button" onClick={auth.signIn}>
                    <p>Log In</p>
                  </button>
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Auth