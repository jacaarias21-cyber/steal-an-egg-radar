const $ = (id) => document.getElementById(id);
let busy = false;

function shortId(id) {
  if (!id) return "—";
  return `${id.slice(0, 8)}…${id.slice(-4)}`;
}

async function loadServers() {
  if (busy) return;
  busy = true;
  $("refresh").disabled = true;
  $("message").textContent = "Consultando la lista pública de Roblox…";
  try {
    const response = await fetch("/api/servers", { cache: "no-store" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "No se pudo cargar la información.");

    const servers = result.servers || [];
    $("serverCount").textContent = servers.length;
    $("playerCount").textContent = servers.reduce((sum, s) => sum + (s.playing || 0), 0);
    $("updated").textContent = new Date(result.fetchedAt).toLocaleTimeString();
    $("status").textContent = "CONECTADO";
    $("status").classList.remove("bad");
    $("message").textContent = servers.length
      ? "Datos recibidos desde la lista pública de servidores."
      : "Roblox no devolvió servidores en esta consulta.";

    $("rows").innerHTML = "";
    if (!servers.length) {
      $("rows").innerHTML = '<tr><td colspan="4" class="empty">No hay servidores para mostrar ahora.</td></tr>';
    } else {
      for (const s of servers) {
        const percent = s.maxPlayers ? Math.min(100, Math.round(s.playing / s.maxPlayers * 100)) : 0;
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${shortId(s.id)}</td><td>${s.playing} / ${s.maxPlayers}</td><td><div class="bar"><i style="width:${percent}%"></i></div></td><td>${s.ping == null ? "—" : `${s.ping} ms`}</td>`;
        $("rows").appendChild(tr);
      }
    }
  } catch (err) {
    $("status").textContent = "SIN CONEXIÓN";
    $("status").classList.add("bad");
    $("message").textContent = err.message;
    $("rows").innerHTML = '<tr><td colspan="4" class="empty">No fue posible cargar los servidores. Pulsa Actualizar para intentar de nuevo.</td></tr>';
  } finally {
    busy = false;
    $("refresh").disabled = false;
  }
}

$("refresh").addEventListener("click", loadServers);
loadServers();
setInterval(loadServers, 30000);
