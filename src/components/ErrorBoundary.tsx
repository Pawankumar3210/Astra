import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = {
  children: ReactNode
}

type State = {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ASTRA render error', error, info)
  }

  override render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen grid place-items-center p-6 text-center">
          <div>
            <p className="kicker">ASTRA // fault</p>
            <h1 className="heading-lg mt-4">Something went off course</h1>
            <p className="prose-narrow mt-5 mx-auto">
              The interface hit an unexpected error. Refresh the page to try again.
            </p>
            <a className="btn btn-primary mt-8" href="/">
              Reload home
            </a>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
