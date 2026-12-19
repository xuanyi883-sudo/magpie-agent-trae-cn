// Magpie runs this descriptor in moejs. Node APIs belong in the Bun companion.
export const agent = {
  id: 'trae-local',
  name: 'Trae CN',
  icon: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHRpdGxlPlRSQUU8L3RpdGxlPjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgcng9IjUiIGZpbGw9IiNGRkZGRkYiLz48cGF0aCBkPSJNMjQgMjAuNTQxSDMuNDI4di0zLjQyNkgwVjMuNGgyNFYyMC41NHpNMy40MjggMTcuMTE1aDE3LjE0NFY2LjgyN0gzLjQyOHYxMC4yODh6bTguNTczLTUuMTk2bC0yLjQyNSAyLjQyNC0yLjQyNC0yLjQyNCAyLjQyNC0yLjQyNCAyLjQyNSAyLjQyNHptNi44NTctLjAwMWwtMi40MjQgMi40MjMtMi40MjUtMi40MjMgMi40MjUtMi40MjUgMi40MjQgMi40MjV6IiBmaWxsPSIjMDAwMDAwIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxLjcgMS43KSBzY2FsZSgwLjg2KSIvPjwvc3ZnPg==",
  dir: '~/.trae-cn',
  config: '~/.config/magpie-trae/connection.json',
  format: 'json',
  ua: ['trae-local'],
  library: {
    instructions: '~/.trae-cn/user_rules/magpie.md',
    mcp: '$APPDATA/Trae CN/User/mcp.json',
    mcpFormat: 'claude',
    skills: '~/.trae-cn/skills',
  },
  notice: '已验证的 Windows 安装和 macOS 标准安装支持自动同步。添加或移除模型后，请重新打开模型菜单、切换项目或重启 Trae CN。手动接入请运行 magpie-trae setup 和 magpie-trae models。',
};

export function connect({ gateway, models }) {
  if (!gateway?.v1 || !gateway?.key) throw new Error('Configure a Magpie gateway first.');
  return {
    version: 2,
    baseURL: gateway.v1,
    gatewayKey: gateway.key,
    models: (models || []).map(m => ({
      id: m.id, name: m.name || m.id,
      context: m.context || 0, output: m.output || 0,
      images: !!m.images, efforts: m.efforts || [],
    })),
  };
}
