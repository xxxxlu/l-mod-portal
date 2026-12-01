/**
 * Cloudflare Pages Function: /api/v1/community/feedback
 * 玩家匿名反馈（指令失效、链接坏了、页面信息有误）。
 *
 * 前台账号已下线（2026-12 批 1）：不再接收、也不再绑定 user_id / 邮箱 / 昵称，
 * 一律记为匿名「单机玩家」。表里的 user_id / player_email 列保留（不写迁移），新记录写 NULL。
 */

export async function onRequestPost(context) {
  const { request, env } = context;
  const db = env.DB || env.lmod_vault_db;

  try {
    const body = await request.json().catch(() => ({}));
    const { game_id, category, content } = body;

    if (!content || typeof content !== 'string' || content.trim().length === 0) {
      return new Response(JSON.stringify({
        code: 40000,
        message: '反馈内容不能为空'
      }), { status: 400, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
    }

    const country = request.headers.get('cf-ipcountry') || 'Unknown';
    const sanitizedGameId = game_id ? String(game_id).slice(0, 64) : null;
    const sanitizedCategory = ['bug_report', 'mod_request', 'comment'].includes(category) ? category : 'bug_report';
    const sanitizedContent = content.trim().slice(0, 1000);
    
    const nickname = '单机玩家';

    if (db) {
      await db.prepare(
        `INSERT INTO community_feedback 
         (game_id, category, content, player_nickname, player_ip_country, user_id, player_email, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`
      ).bind(
        sanitizedGameId,
        sanitizedCategory,
        sanitizedContent,
        nickname,
        country,
        null,
        null
      ).run();

      return new Response(JSON.stringify({
        code: 0,
        message: 'success',
        data: {
          submitted: true,
          notice: '感谢反馈！老L智库运维中台已实时收录排查。'
        }
      }), {
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      });
    }

    return new Response(JSON.stringify({
      code: 0,
      message: 'success',
      data: { submitted: true, notice: 'Feedback received (staging mode)' }
    }), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' }
    });

  } catch (err) {
    return new Response(JSON.stringify({
      code: 50000,
      message: 'Failed to process feedback',
      details: err.message
    }), { status: 500, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
  }
}
