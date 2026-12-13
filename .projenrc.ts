import { awscdk, github, javascript } from 'projen';
const project = new awscdk.AwsCdkConstructLibrary({
  author: 'Kazuho CryerShinozuka',
  authorAddress: 'malaysia.cryer@gmail.com',
  cdkVersion: '2.168.0',
  defaultReleaseBranch: 'main',
  packageManager: javascript.NodePackageManager.YARN_CLASSIC,
  githubOptions: {
    pullRequestLintOptions: {
      trigger: github.PullRequestLintTrigger.PULL_REQUEST,
    },
  },
  jsiiVersion: '~6.0.0',
  majorVersion: 1,
  name: 'cdk-code-server',
  projenrcTs: true,
  repositoryUrl: 'https://github.com/badmintoncryer/cdk-code-server.git',
  keywords: ['aws', 'cdk', 'ec2', 'nodejs', 'aws-cdk', 'vscode'],
  gitignore: ['*.js', '*.d.ts', '!test/.*.snapshot/**/*', '.tmp'],
  deps: [],
  bundledDeps: [
    '@open-constructs/aws-cdk',
  ],
  peerDeps: [],
  description: 'CDK Construct for a VSCode Server development environment on EC2',
  devDeps: [
    '@aws-cdk/integ-runner@2.168.0-alpha.0',
    '@aws-cdk/integ-tests-alpha@2.168.0-alpha.0',
  ],
  releaseToNpm: true,
  packageName: 'cdk-code-server',
  npmTrustedPublishing: true,
  workflowNodeVersion: '26',
  publishToPypi: {
    distName: 'cdk-code-server',
    module: 'cdk_code_server',
    trustedPublishing: true,
  },
});
project.projectBuild.testTask.exec(
  'yarn tsc -p test/tsconfig.json --noEmit false --outDir . && yarn integ-runner',
);
project.synth();
