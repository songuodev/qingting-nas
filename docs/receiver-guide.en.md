# QingTing Family Music Connection Guide

This guide explains how to connect a home computer, NAS, or authorized remote source to QingTing, then listen through the web player, a third-party app, or a device on the home network.

[English](receiver-guide.en.md) · [简体中文](receiver-guide.md)

## Understand the two directions

- **Music sources connect to QingTing:** computer folders, NAS shares, cloud drives, WebDAV, SFTP/SSH, S3, and other supported sources provide music for the library.
- **Players receive music from QingTing:** the web player, third-party apps, WebDAV clients, and DLNA/UPnP devices access music permitted for the signed-in member.

A NAS can be the music source. A home computer or compatible host running QingTing manages the library and serves playback. They do not have to be the same device.

## Build a family library

1. Install QingTing on a home host that can stay powered on and connected.
2. On first launch, open the management center and create the family administrator account.
3. Open **Music Sources** and choose a local folder, SMB/Samba, WebDAV, SFTP/SSH, Subsonic/OpenSubsonic, S3-compatible storage, or another source offered by the current version.
4. Enter the requested address and account details. Test the connection, then choose the folder that contains music.
5. Save and sync. If a source goes offline, an account expires, or files are moved, some tracks may become unavailable.
6. Open the web player on the home network and test several tracks before creating separate accounts for family members.

Connecting a remote source does not copy the entire library at once. Sources such as WebDAV, SMB, SFTP/SSH, and S3 are read on demand. Cloud-drive playback and caching details depend on the current version.

## Connect a NAS share

Create a music share on the NAS with read-only or otherwise minimal required permissions. Make sure the QingTing host can reach it. In the management center, choose SMB/Samba, enter the NAS address, share name, and an account with read access. Test the connection, select the music folder, and sync.

If QingTing runs on a different host, the host and NAS must be reachable on the same home network or VPN. Do not expose SMB port 445 to the public internet. For remote listening, use a QingTing remote entry that an administrator has enabled and confirmed ready.

Direct installation on a NAS depends on its operating system and CPU architecture. Check the [official download page](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/downloads); Linux by itself does not guarantee NAS compatibility.

## Listen in the browser

At home, connect a phone, tablet, or computer to the home network, open the player address shared by the administrator, and sign in with your own family member account. Each member can access only the library permitted for that account.

To listen away from home, an administrator opens **Settings → Remote Playback**, enables the feature, and waits until the management center shows that the entry is ready. They can then share the current listening address or QR code. Open it over cellular data or another Wi-Fi network and sign in. The home music host must remain powered on and connected, and the sources must remain available.

Share the listening entry only with trusted family members. A home network address usually cannot be reached from outside the home; use the current remote entry shown in the management center.

## Connect a Subsonic-compatible music app

QingTing provides a commonly used subset of Subsonic/OpenSubsonic features and a Navidrome-compatible interface. It is not a claim of complete protocol implementation.

1. Sign in to the QingTing player and open **Connect external music app** from the account menu.
2. Generate a connection key. Copy the server address, username, and key shown by QingTing.
3. In the third-party app, add a Subsonic, OpenSubsonic, or Navidrome service.
4. Enter the server address and username from QingTing. Enter the connection key in the password field.
5. Test the connection and save it. For access across networks, make sure the remote entry is ready and the app supports the interface QingTing provides.

The key is shown only once and belongs to the account. Do not post it publicly. If you generate a new key, update it in the music app as well.

## Connect a WebDAV client

QingTing can read an external WebDAV source, and it can also provide a read-only WebDAV playback interface for family members. These are different connection directions; their addresses and credentials are not interchangeable.

Use the WebDAV connection details from the QingTing account page. The external playback interface supports browsing and reading, not uploading, editing, or deleting files. Before connecting across networks, an administrator must confirm remote access is ready. Use HTTPS or a trusted home network/VPN and keep the connection key private.

## Connect DLNA / UPnP devices

Compatible TVs and speakers can discover QingTing and play tracks on a reachable home network. DLNA/UPnP relies on local network discovery and does not discover devices over the public internet. VLANs, guest Wi-Fi, or firewall rules may block discovery; SSDP uses UDP port 1900 on the local network.

## Other integrations

The authenticated JSON player API can access the signed-in account's permitted library, playlists, listening history, lyrics, artwork, and audio streams. It does not allow anonymous access. For exact API paths and request formats, use documentation supplied with the current client or management page; this guide does not invent unpublished endpoint details.

## Security and privacy

- Connect only music sources you own or are authorized to access.
- Create separate accounts for family members instead of sharing the administrator login.
- Do not share passwords, connection keys, or family listening links publicly.
- Use SMB only on a trusted home network or VPN; do not expose it directly to the public internet.
- Before remote listening, confirm the home host, network, and music sources are available.
- Check the version, architecture, and SHA-256 shown by the official download page.

## Official links

- [QingTing website](https://qingting.motoagent.net/)
- [Official user help](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/help)
- [Official downloads and checksums](https://qingting.motoagent.net/b1e67711ec0fd5fa20604c675f8d60a94/downloads)
- [English README](../README.md)
- [中文项目说明](../README.zh-CN.md)
