// One-line installers: download the Compose launcher for a git ref into a new folder and start it.
// Releases are tagged release/<version>; the nightly build follows the dev branch.
const installerCommand = (ref: string, folder: string, windows: boolean) => {
  const curl = windows ? 'curl.exe' : 'curl';
  const launcher = windows ? 'start.cmd' : 'start';
  const start = windows ? '.\\start.cmd' : 'sh start';
  return `mkdir ${folder} && cd ${folder} && ${curl} -fsSL --fail-early --remote-name-all "https://raw.githubusercontent.com/apache/streampipes/${ref}/installer/compose/{docker-compose.yml,.env.example,configure,${launcher}}" && ${start}`;
};

export const releaseComposeCommand = (version: string, windows = false) => installerCommand(`release/${version}`, `streampipes-${version}`, windows);

export const nightlyComposeCommand = installerCommand('dev', 'streampipes-dev', false);
export const nightlyWindowsCommand = installerCommand('dev', 'streampipes-dev', true);
