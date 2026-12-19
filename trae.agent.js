// Magpie runs this descriptor in moejs. Node APIs belong in the Bun companion.
export const agent = {
  id: 'trae-local',
  name: 'Trae CN',
  icon: "data:image/svg+xml;base64,PHN2ZyBmaWxsPSJjdXJyZW50Q29sb3IiIGZpbGwtcnVsZT0iZXZlbm9kZCIgaGVpZ2h0PSIxZW0iIHN0eWxlPSJmbGV4Om5vbmU7bGluZS1oZWlnaHQ6MSIgdmlld0JveD0iMCAwIDI0IDI0IiB3aWR0aD0iMWVtIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjx0aXRsZT5UUkFFPC90aXRsZT48cGF0aCBkPSJNMjQgMjAuNTQxSDMuNDI4di0zLjQyNkgwVjMuNGgyNFYyMC41NHpNMy40MjggMTcuMTE1aDE3LjE0NFY2LjgyN0gzLjQyOHYxMC4yODh6bTguNTczLTUuMTk2bC0yLjQyNSAyLjQyNC0yLjQyNC0yLjQyNCAyLjQyNC0yLjQyNCAyLjQyNSAyLjQyNHptNi44NTctLjAwMWwtMi40MjQgMi40MjMtMi40MjUtMi40MjMgMi40MjUtMi40MjUgMi40MjQgMi40MjV6Ij48L3BhdGg+PC9zdmc+",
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
