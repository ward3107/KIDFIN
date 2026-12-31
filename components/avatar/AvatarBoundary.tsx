import React from 'react';

/** Keeps the conversation usable when the 3D robot cannot be drawn. */
export class AvatarBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <div className="kiwi-avatar-fallback" role="img" aria-label="Kiwi">🤖</div> : this.props.children; }
}
