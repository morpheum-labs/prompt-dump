import { useEffect, useState } from 'react';
import type { BoardId, PostSort } from '../../domain/types';
import { fetchBoardPosts } from '../../services/mockApi';

export function CommunityBoardPanel({
  board,
  refreshKey,
}: {
  board: BoardId;
  refreshKey: number;
}) {
  const [sort, setSort] = useState<PostSort>('new');
  const [posts, setPosts] = useState<Awaited<ReturnType<typeof fetchBoardPosts>>>([]);

  useEffect(() => {
    fetchBoardPosts(board, sort).then(setPosts);
  }, [board, sort, refreshKey]);

  return (
    <div className="cpanel" id={board === 'market' ? 'cmk' : board === 'oracle' ? 'cor' : 'car'}>
      <div className="sort-toggle">
        {(['new', 'hot', 'top'] as const).map((s) => (
          <button
            key={s}
            type="button"
            className={`sort-btn ${sort === s ? 'active' : ''}`}
            onClick={() => setSort(s)}
          >
            {s === 'new' ? '🕐 New' : s === 'hot' ? '🔥 Hot' : '⭐ Top'}
          </button>
        ))}
      </div>
      <div id={`pl-${board}`}>
        {posts.map((p) => (
          <div
            key={p.id}
            className={`post-item ${(p.likes_count ?? 0) >= 5 ? 'hot' : ''}`}
          >
            <div className="post-title">{p.title}</div>
            <div className="post-content">{(p.content ?? '').slice(0, 200)}</div>
            <div className="post-meta">
              <span>👤 {p.author_name}</span>
              <span>♥ {p.likes_count}</span>
              <span>💬 {p.comment_count}</span>
              <span>👎 {p.dislikes_count}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
