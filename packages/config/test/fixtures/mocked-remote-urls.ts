export const mockedRemoteUrls = [
  {
    url: "git@github.com:user-id/repo-name.git",
    expected: "https://github.com/user-id/repo-name.git"
  },
  {
    url: "git@gitlab.com:user-id/repo-name.git",
    expected: "https://gitlab.com/user-id/repo-name.git"
  },
  {
    url: "git@bitbucket.org:user-id/repo-name.git",
    expected: "https://bitbucket.org/user-id/repo-name.git"
  },
  {
    url: "git@codeberg.org:user-id/repo-name.git",
    expected: "https://codeberg.org/user-id/repo-name.git"
  },
  {
    url: "git@gitea.com:user-id/repo-name.git",
    expected: "https://gitea.com/user-id/repo-name.git"
  },
  {
    url: "git@forgejo.org:user-id/repo-name.git",
    expected: "https://forgejo.org/user-id/repo-name.git"
  },
  {
    url: "ssh://git@github.com/user-id/repo-name.git",
    expected: "https://github.com/user-id/repo-name.git"
  },
  {
    url: "ssh://git@gitlab.com/user-id/repo-name.git",
    expected: "https://gitlab.com/user-id/repo-name.git"
  },
  {
    url: "ssh://git@bitbucket.org/user-id/repo-name.git",
    expected: "https://bitbucket.org/user-id/repo-name.git"
  },
  {
    url: "ssh://git@codeberg.org/user-id/repo-name.git",
    expected: "https://codeberg.org/user-id/repo-name.git"
  },
  {
    url: "ssh://git@gitea.com/user-id/repo-name.git",
    expected: "https://gitea.com/user-id/repo-name.git"
  },
  {
    url: "ssh://git@forgejo.org/user-id/repo-name.git",
    expected: "https://forgejo.org/user-id/repo-name.git"
  },
  {
    url: "git+ssh://git@github.com/user-id/repo-name.git",
    expected: "https://github.com/user-id/repo-name.git"
  },
  {
    url: "git+ssh://git@gitlab.com/user-id/repo-name.git",
    expected: "https://gitlab.com/user-id/repo-name.git"
  },
  {
    url: "git+ssh://git@bitbucket.org/user-id/repo-name.git",
    expected: "https://bitbucket.org/user-id/repo-name.git"
  },
  {
    url: "git+ssh://git@codeberg.org/user-id/repo-name.git",
    expected: "https://codeberg.org/user-id/repo-name.git"
  },
  {
    url: "git+ssh://git@gitea.com/user-id/repo-name.git",
    expected: "https://gitea.com/user-id/repo-name.git"
  },
  {
    url: "git+ssh://git@forgejo.org/user-id/repo-name.git",
    expected: "https://forgejo.org/user-id/repo-name.git"
  },
  {
    url: "https://github.com/user-id/repo-name.git",
    expected: "https://github.com/user-id/repo-name.git"
  },
  {
    url: "https://gitlab.com/user-id/repo-name.git",
    expected: "https://gitlab.com/user-id/repo-name.git"
  },
  {
    url: "https://bitbucket.org/user-id/repo-name.git",
    expected: "https://bitbucket.org/user-id/repo-name.git"
  },
  {
    url: "https://codeberg.org/user-id/repo-name.git",
    expected: "https://codeberg.org/user-id/repo-name.git"
  },
  {
    url: "https://gitea.com/user-id/repo-name.git",
    expected: "https://gitea.com/user-id/repo-name.git"
  },
  {
    url: "https://forgejo.org/user-id/repo-name.git",
    expected: "https://forgejo.org/user-id/repo-name.git"
  },
  {
    url: "git+https://github.com/user-id/repo-name.git",
    expected: "https://github.com/user-id/repo-name.git"
  },
  {
    url: "git+https://gitlab.com/user-id/repo-name.git",
    expected: "https://gitlab.com/user-id/repo-name.git"
  },
  {
    url: "git+https://bitbucket.org/user-id/repo-name.git",
    expected: "https://bitbucket.org/user-id/repo-name.git"
  },
  {
    url: "git+https://codeberg.org/user-id/repo-name.git",
    expected: "https://codeberg.org/user-id/repo-name.git"
  },
  {
    url: "git+https://gitea.com/user-id/repo-name.git",
    expected: "https://gitea.com/user-id/repo-name.git"
  },
  {
    url: "git+https://forgejo.org/user-id/repo-name.git",
    expected: "https://forgejo.org/user-id/repo-name.git"
  },
  { url: "github:user-id/repo-name", expected: "https://github.com/user-id/repo-name.git" },
  { url: "gitlab:user-id/repo-name", expected: "https://gitlab.com/user-id/repo-name.git" },
  { url: "bitbucket:user-id/repo-name", expected: "https://bitbucket.org/user-id/repo-name.git" }
];
