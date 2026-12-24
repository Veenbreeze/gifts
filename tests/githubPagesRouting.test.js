import test from "node:test";
import assert from "node:assert/strict";
import { getGitHubPagesRestoreTarget, restoreGitHubPagesRoute } from "../src/utils/githubPagesRouting.js";

const redirectSearch = (payload) => `?p=${encodeURIComponent(payload).replace(/%26/g, "~and~")}`;

test("restores a direct gift route and keeps its original gift ID", () => {
  const location = {
    pathname: "/gifts/",
    search: redirectSearch("/gift/TEST123"),
    hash: "",
  };

  assert.equal(getGitHubPagesRestoreTarget(location, "/gifts/"), "/gifts/gift/TEST123");
});

test("restores query parameters, encoded ampersands, and the hash", () => {
  const location = {
    pathname: "/gifts/",
    search: redirectSearch("/gift/TEST123?d=one%26two&source=share#questions"),
    hash: "",
  };

  assert.equal(
    getGitHubPagesRestoreTarget(location, "/gifts/"),
    "/gifts/gift/TEST123?d=one%26two&source=share#questions"
  );
});

test("restoration is limited to the project root and cannot escape the base path", () => {
  assert.equal(
    getGitHubPagesRestoreTarget({ pathname: "/gifts/create", search: "?p=%2Fgift%2FTEST123", hash: "" }, "/gifts/"),
    null
  );
  assert.equal(
    getGitHubPagesRestoreTarget({ pathname: "/gifts/", search: redirectSearch("/../outside"), hash: "" }, "/gifts/"),
    null
  );
});

test("replaces the fallback entry before routing and is idempotent", () => {
  const location = { pathname: "/gifts/", search: redirectSearch("/create"), hash: "" };
  const calls = [];
  const history = { replaceState: (...args) => calls.push(args) };

  assert.equal(restoreGitHubPagesRoute(location, history, "/gifts/"), true);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][2], "/gifts/create");
  assert.equal(restoreGitHubPagesRoute({ pathname: "/gifts/create", search: "", hash: "" }, history, "/gifts/"), false);
  assert.equal(calls.length, 1);
});
