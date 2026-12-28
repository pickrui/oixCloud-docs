# Helper on Linux and runtime diagnostics

For Linux / NAS, use the public container image `ghcr.io/pickrui/oixcloud-external-proxy-program:latest`. It supports `linux/amd64` and `linux/arm64` and requires Docker Engine and Docker Compose. The `-amd64`, `-arm64` and `-legacy` files on GitHub Releases are macOS executables, not standalone Linux programs.

## Check the volume before recreating a container {#migration}

**Recreation interrupts connections and can lose device identity and port mappings outside the persistent volume.** Skip ahead for a new installation. With the default `10001:10001` user, retain the existing `oixcloud-data` volume. Never run `docker compose down -v` during migration.

1. If you changed the container user on v0.1.7 or earlier, follow the [volume checks](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/docker.md#english) for the actual UID, registered home directory and mounts. Older data can be in another home directory even with `HOME=/data`.
2. If data is outside the volume, run `docker compose stop helper` and keep the old container. Privately back up Helper data from the old home, including hidden files, device identity and port mappings. Preserve relative paths when moving it into the volume and avoid overwriting existing data.
3. From v0.1.8 the official image defaults to `/data`. Check the writable mount, ownership, configuration read access and write access to existing state directories for the actual user. Then start or recreate, check nodes and mappings with the status command below and test a connection.

## Validate before starting


<figure class="guide-figure">
  <a href="/illustrations/helper-linux-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="oixCloud Helper · Run and diagnose Helper on Linux or Docker">
    <img src="/illustrations/helper-linux-en.svg?v=20261223-4" alt="oixCloud Helper · Run and diagnose Helper on Linux or Docker" width="1120" height="1100" :loading="$isGuidePage ? 'eager' : 'lazy'" :fetchpriority="$isGuidePage ? 'high' : 'auto'">
  </a>
  <figcaption>Interface simulation based on the maintained version · Fictional data</figcaption>
</figure>

Follow the [public Docker guide](https://github.com/pickrui/oixcloud-external-proxy-program/blob/main/docs/docker.md#english) for `compose.yaml`, `config.example.json` and the custom rules file. Copy the example to `config.json`. Set `accessToken` to the [full Access Token shown when you create it](/en/account/access-tokens#manual-token), or use `email` and `password`. Set LAN credentials separately. Allow the container user (default `10001:10001`) to read the file and restrict other users’ access.

::: warning Restrict access before starting
Compose publishes ports on all host interfaces by default. Configure `lanAuth`, restrict the firewall and check each fixed `listeners` address. For local use, bind the host side of `ports` to `127.0.0.1`. This leaves the container listening on `0.0.0.0:6172` by default.
:::

The example publishes TCP `6172`, TCP `7200–7399` and UDP `10000–10099`. Older mappings may fall outside those ranges. Adjust `ports` and [check the persistent volume](#migration). Before starting, select the plan and validate the configuration below.

For token access, [configure the team token](#team-plan) and run the commands in order. If you joined with a website account, run the first command in the Compose directory to pull the image, [set the membership record ID](#team-plan), then continue with configuration checks. For a personal plan, run the commands in order:

```sh
docker compose pull
docker compose run --rm --no-deps helper --check-config --config /config/config.json
docker compose run --rm --no-deps helper --diagnose-config --map --listen 0.0.0.0:6172 --bind 0.0.0.0 --config /config/config.json
docker compose up -d
docker compose ps
```

Confirm success before proceeding to each command. Configuration checks return `0` for success or `2` for configuration problems, without signing in. Port diagnostics briefly bind and release ports inside the temporary container; they do not check host port conflicts, upstream connectivity or the firewall. Verify container status and a real connection after startup.

The container loads managed nodes after it starts, without device approval. The first sign-in sends a new-device alert to your account; see [New devices and sign-in alerts](/en/account/client-sign-in#device-approval).

## Switch team plans {#team-plan}

With a [team token](/en/account/team-member#sign-in), set `accessToken` in `config.json`, omit both `teamMemberID` and `--team-member-id` and skip the team lookup. No plan selection is needed. The switching steps below apply only to website accounts.

To use a [team seat](/en/account/team-member#switch), list teams for the signed-in account before starting the service. Run this command separately from the service startup options:

```sh
docker compose run --rm --no-deps helper --config /config/config.json --teams
```

Check for a `--team-member-id` startup option first. It overrides the configuration file. Set the top-level `teamMemberID` in `config.json` to the numeric record ID, not the seat number. To switch back, remove that field and make sure the startup command does not set `--team-member-id`. For a first installation, follow the validation and startup steps above.

For an existing container, validate the configuration again. **Recreating the container interrupts active connections.** When a brief interruption is acceptable, run `docker compose up -d --force-recreate helper` and refresh local subscriptions in downstream clients.

## Read back runtime status

Open another terminal in the Compose directory on the host. Check HTTP health, then query the running instance inside the container.

```sh
curl --fail http://127.0.0.1:6172/health
docker compose exec helper oixcloud-external-proxy-program --action status
```

`ok` from `/health` only means the HTTP service is alive. `--action status` reports version, mode, uptime, last refresh, node/mapping counts, readiness and binding errors. `ready` does not prove every upstream node works, and reading status does not refresh subscriptions.

### Open the management page {#manage}

The Linux service exposes traffic, connections and port mappings at `/manage`. By default only loopback inside the container is allowed. Even a host request to a published port may be treated as remote. **This page uses HTTP. Keep it off the public internet.**

For a trusted LAN, configure `lanAuth` first and restrict the published host address and firewall sources. Add `--web-lan` to the Compose `command`, [check the volume](#migration) and recreate. Visit `http://HOST:6172/manage` with the actual LAN address and published port. Use an IP address or `localhost` as the hostname. Remove the flag and recreate the container when LAN management is no longer needed.

### Where to choose nodes and set rules {#routing}

- **Choose a node.** The published Compose setup uses multi-port mapping. Open a Select group in the client using the mappings and pick the mapped node. An app using a fixed port uses that port's node. For fixed `listeners`, check the [listener-to-node mapping](/en/other/helper-mapping).
- **Example**. If the [management page](#manage) maps node A to `7216` and Compose maps host port `8216` to container port `7216`, use the host address and `8216` in your app. Check your actual mapping. Port `6172` serves configuration and status by default.
- **Route a website.** If you import the Surge profile generated by Helper, [add the rule](/en/other/surge-routing#routing-rules) to the file mounted at `/config/custom.conf` in Compose, save it, then fetch the profile again in the client. If you only import a node list, configure rules and groups in the receiving client.
- **Use multiple hops.** For a managed relay, eligible accounts can [configure an internal relay](/en/account/relay#internal-relay) and select the entry node in the receiving client. Revisit the destination and check its matched rule and exit there.

### Verify the app using the proxy {#capture-dns}

Set the receiving app to use the host address and a published proxy port, then open a website. The default port `6172` serves configuration and status. For device-wide capture, routing modes or website DNS, configure the client handling that device’s traffic, such as [FlClash for oixCloud](/en/flclash/capture) or [Surge Mac](/en/other/surge-routing#capture-mode). Check the new request and exit in that client.


## Container checklist

| Item | Requirement |
| --- | --- |
| Configuration | Mount at `/config/config.json`, preferably read-only; the actual container user must be able to read it. |
| State | Persist `/data` and make it writable by that user. |
| Subscription | Publish the actual HTTP port, `6172` by default. |
| Proxy | Publish fixed TCP listener ports or the actual automatic mapping range. Publishing only `6172` cannot forward proxy traffic. |
| UDP | Configure `udpPortRange` and publish the same UDP port numbers. |
| NAT / bridge | Set `udpAdvertiseAddress` to a host IPv4 address reachable by clients; this changes advertisement, not binding or port publication. |
| Health check | Update `OIXCLOUD_SERVE_PORT` if the HTTP port changes. |

Configure LAN authentication before non-loopback access. Subscription and proxy listeners are separate (`--listen` and `--bind` in the CLI); also check fixed-listener addresses. Limit published host addresses and firewall scope to the LAN access you need.

If a `/clash` subscription via a published Docker port or LAN returns nodes but no usage or expiry details, configure `lanAuth` and supply the corresponding username and password in the subscription request. With authentication disabled, LAN clients can still retrieve nodes but not those account details.

## Filters and troubleshooting

1. In [Subscription Management](https://oixcloud.com/user/sub_manage), edit the URL the container actually uses, or change the filter in macOS Helper using **that same URL**. For a manually created Access Token, check its [subscription binding](/en/account/subscriptions).
2. Choose **Refresh nodes** in the [dashboard](#manage) or run `docker compose exec helper oixcloud-external-proxy-program --action refresh`. The reply `accepted` acknowledges the request. If a refresh is running or the last request was accepted less than 10 seconds ago, the command returns `busy` and the web request returns HTTP 429. Try again later.
3. Run `--action status`. Check that `nodeRefreshResult` is `ok` and `lastSuccessAt` has advanced. Verify `nodeCount` and `mappingCount`, refresh downstream profiles and test a retained node. **Pause updates** stops page polling only. Scheduled node refreshes continue.

<figure class="guide-figure">
  <a href="/illustrations/helper-linux-refresh-en.svg?v=20261223-4" target="_blank" rel="noopener" aria-label="Check node and mapping status after requesting a refresh">
    <img src="/illustrations/helper-linux-refresh-en.svg?v=20261223-4" alt="Check node and mapping status after requesting a refresh" width="1120" height="1100" loading="lazy">
  </a>
  <figcaption>Illustration · Fictional data</figcaption>
</figure>

| Symptom | Check |
| --- | --- |
| Configuration check fails | Field format, port ranges and paths; retain the original error. |
| HTTP works but no mappings | Account/plan, retained nodes, `listeners: []`, exact fixed node names and port conflicts. |
| HTTP `/status` returns 403 | The container listens on a non-loopback address without `lanAuth`. A host-only port binding does not change this. Use the container command above. |
| HTTP `/status` returns 401 | With `lanAuth` configured, supply the correct LAN username and password. |
| TCP works but UDP fails | UDP publication, advertised address, firewall and client reachability. |
| Node DNS or TLS fails | Current DNS, system time, captive portal and full error; do not bypass certificate validation. |

Reports should include version, launch method, mode, port-check results and a status summary, without a credential-bearing configuration file.
