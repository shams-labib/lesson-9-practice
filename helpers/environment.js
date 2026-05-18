/*
title : managed environment section
*/

// Module scaffolding

const environment = {};

environment.staging = {
  port: 3000,
  envName: "staging",
};

environment.production = {
  port: 5000,
  envName: "production",
};

const currentEnvironment =
  typeof process.env.NODE_ENV === "string" ? process.env.NODE_ENV : "staging";

// export environment
const environmentExport =
  typeof environment[currentEnvironment] === "object"
    ? environment[currentEnvironment]
    : environment.staging;

module.exports = environmentExport;
