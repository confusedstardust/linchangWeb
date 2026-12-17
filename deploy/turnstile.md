# 教师广场 Turnstile

生产 Compose 将主机 /etc/narrativeos/turnstile 只读挂到 /run/nar-security。目录 0700、security.json 0600，属主为容器运行用户。文件仅包含 mode、siteKey、secretKey、signingSecret 四个字段。签名密钥独立随机生成 32 字节并用十六进制编码。禁止提交配置、记录 token 或向浏览器发送任何私钥。Global Managed Widget 允许 narrativeos.cn 和 www.narrativeos.cn，前端使用 interaction-only。

原子替换文件后按请求读取。off 关闭，observe 不拦截并对命中日志采样，enforce 生效。初始缺文件时关闭，运行期间读取异常沿用上一份有效配置。紧急回退将 mode 设为 off，保留原有 Nginx 限流。

未登录的中、英、繁体广场列表筛选值合计至少 3 个或页码超过 5 时，在作品查询前验证。公开 works API 在 offset ≥60、page >5 或 limit >24 时校验，403 verification_required 返回公开 siteKey，429 rate_limited 等待后重试。登录会话仍需服务端确认。普通页、课堂和支付不依赖验证服务。

POST /api/browser-verification/verify 要求同源 HTTPS JSON token。服务端向全球 Siteverify 核对 success、hostname 和 teacher_plaza action。成功返回 204 并写入 30 分钟 Secure HttpOnly 主机 Cookie；失败不签发。签发尝试每 IP 每分钟 20 次、进程总量 180 次，访客凭证每分钟 30 次。信任生产反向代理覆盖的 X-Real-IP。内存窗口随进程重启清空，横向扩容需共享计数。客户端向 Cloudflare 加载脚本，需在隐私披露中覆盖该第三方处理。

执行 node --test tests/plaza-guard.test.mjs 和 npm run build。发布后使用匿名窗口核对简单访问、三项筛选、深分页、Cookie 复用及脚本失败重试。观察 403、429、503 和验证成功率。不要用模拟测试的结果替代真机通过率。
