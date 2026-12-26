import { expect, it } from "vitest";

import { switchUrlToHttpsProtocol } from "../src/switch-url-to-https-protocol.js";
import { mockedRemoteUrls } from "./fixtures/mocked-remote-urls.js";

it.each(mockedRemoteUrls)("should return $expected for URL $url", ({ url, expected }) => {
  expect(switchUrlToHttpsProtocol(url)).toBe(expected);
});
