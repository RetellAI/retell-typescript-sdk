// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import path from 'node:path';
import util from 'node:util';
import Fuse from 'fuse.js';
import ts from 'typescript';
import { WorkerOutput } from './code-tool-types';
import { Retell, ClientOptions } from 'retell-sdk';

async function tseval(code: string) {
  return import('data:application/typescript;charset=utf-8;base64,' + Buffer.from(code).toString('base64'));
}

function getRunFunctionSource(code: string): {
  type: 'declaration' | 'expression';
  client: string | undefined;
  code: string;
} | null {
  const sourceFile = ts.createSourceFile('code.ts', code, ts.ScriptTarget.Latest, true);
  const printer = ts.createPrinter();

  for (const statement of sourceFile.statements) {
    // Check for top-level function declarations
    if (ts.isFunctionDeclaration(statement)) {
      if (statement.name?.text === 'run') {
        return {
          type: 'declaration',
          client: statement.parameters[0]?.name.getText(),
          code: printer.printNode(ts.EmitHint.Unspecified, statement.body!, sourceFile),
        };
      }
    }

    // Check for variable declarations: const run = () => {} or const run = function() {}
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === 'run' &&
          // Check if it's initialized with a function
          declaration.initializer &&
          (ts.isFunctionExpression(declaration.initializer) || ts.isArrowFunction(declaration.initializer))
        ) {
          return {
            type: 'expression',
            client: declaration.initializer.parameters[0]?.name.getText(),
            code: printer.printNode(ts.EmitHint.Unspecified, declaration.initializer, sourceFile),
          };
        }
      }
    }
  }

  return null;
}

function getTSDiagnostics(code: string): string[] {
  const functionSource = getRunFunctionSource(code)!;
  const codeWithImport = [
    'import { Retell } from "retell-sdk";',
    functionSource.type === 'declaration' ?
      `async function run(${functionSource.client}: Retell)`
    : `const run: (${functionSource.client}: Retell) => Promise<unknown> =`,
    functionSource.code,
  ].join('\n');
  const sourcePath = path.resolve('code.ts');
  const ast = ts.createSourceFile(sourcePath, codeWithImport, ts.ScriptTarget.Latest, true);
  const options = ts.getDefaultCompilerOptions();
  options.target = ts.ScriptTarget.Latest;
  options.module = ts.ModuleKind.NodeNext;
  options.moduleResolution = ts.ModuleResolutionKind.NodeNext;
  const host = ts.createCompilerHost(options, true);
  const newHost: typeof host = {
    ...host,
    getSourceFile: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return ast;
      }
      return host.getSourceFile(...args);
    },
    readFile: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return codeWithImport;
      }
      return host.readFile(...args);
    },
    fileExists: (...args) => {
      if (path.resolve(args[0]) === sourcePath) {
        return true;
      }
      return host.fileExists(...args);
    },
  };
  const program = ts.createProgram({
    options,
    rootNames: [sourcePath],
    host: newHost,
  });
  const diagnostics = ts.getPreEmitDiagnostics(program, ast);
  return diagnostics.map((d) => {
    const message = ts.flattenDiagnosticMessageText(d.messageText, '\n');
    if (!d.file || !d.start) return `- ${message}`;
    const { line: lineNumber } = ts.getLineAndCharacterOfPosition(d.file, d.start);
    const line = codeWithImport.split('\n').at(lineNumber)?.trim();
    return line ? `- ${message}\n    ${line}` : `- ${message}`;
  });
}

const fuse = new Fuse(
  [
    'client.call.createPhoneCall',
    'client.call.createWebCall',
    'client.call.delete',
    'client.call.list',
    'client.call.listenLive',
    'client.call.registerPhoneCall',
    'client.call.rerunAnalysis',
    'client.call.retrieve',
    'client.call.stop',
    'client.call.takeOverLive',
    'client.call.update',
    'client.call.updateLive',
    'client.chat.create',
    'client.chat.createChatCompletion',
    'client.chat.createSMSChat',
    'client.chat.delete',
    'client.chat.end',
    'client.chat.list',
    'client.chat.recordMessage',
    'client.chat.rerunAnalysis',
    'client.chat.retrieve',
    'client.chat.update',
    'client.phoneNumber.create',
    'client.phoneNumber.delete',
    'client.phoneNumber.import',
    'client.phoneNumber.list',
    'client.phoneNumber.retrieve',
    'client.phoneNumber.search',
    'client.phoneNumber.update',
    'client.agent.create',
    'client.agent.createVersion',
    'client.agent.delete',
    'client.agent.deleteVersion',
    'client.agent.getHandbookPresets',
    'client.agent.getRoot',
    'client.agent.list',
    'client.agent.listVersions',
    'client.agent.publish',
    'client.agent.repair',
    'client.agent.retrieve',
    'client.agent.update',
    'client.agent.updateRoot',
    'client.chatAgent.create',
    'client.chatAgent.createVersion',
    'client.chatAgent.delete',
    'client.chatAgent.deleteVersion',
    'client.chatAgent.list',
    'client.chatAgent.publish',
    'client.chatAgent.retrieve',
    'client.chatAgent.update',
    'client.llm.create',
    'client.llm.delete',
    'client.llm.list',
    'client.llm.retrieve',
    'client.llm.update',
    'client.conversationFlow.create',
    'client.conversationFlow.delete',
    'client.conversationFlow.list',
    'client.conversationFlow.retrieve',
    'client.conversationFlow.update',
    'client.conversationFlowComponent.create',
    'client.conversationFlowComponent.delete',
    'client.conversationFlowComponent.list',
    'client.conversationFlowComponent.retrieve',
    'client.conversationFlowComponent.update',
    'client.knowledgeBase.addSources',
    'client.knowledgeBase.create',
    'client.knowledgeBase.delete',
    'client.knowledgeBase.deleteSource',
    'client.knowledgeBase.list',
    'client.knowledgeBase.refresh',
    'client.knowledgeBase.retrieve',
    'client.voice.addResource',
    'client.voice.clone',
    'client.voice.list',
    'client.voice.retrieve',
    'client.voice.search',
    'client.asset.create',
    'client.concurrency.retrieve',
    'client.identity.retrieve',
    'client.exportRequest.list',
    'client.batchCall.createBatchCall',
    'client.tests.createBatchTest',
    'client.tests.createTestCaseDefinition',
    'client.tests.deleteTestCaseDefinition',
    'client.tests.getBatchTest',
    'client.tests.getTestCaseDefinition',
    'client.tests.getTestRun',
    'client.tests.listBatchTests',
    'client.tests.listTestCaseDefinitions',
    'client.tests.listTestRuns',
    'client.tests.updateTestCaseDefinition',
    'client.playground.completion',
    'client.mcpTool.getMcpTools',
    'client.campaign.create',
    'client.campaign.delete',
    'client.campaign.duplicate',
    'client.campaign.get',
    'client.campaign.launch',
    'client.campaign.list',
    'client.campaign.pause',
    'client.campaign.purchaseNumbers',
    'client.campaign.resume',
    'client.campaign.stop',
    'client.campaign.update',
    'client.campaign.uploadAndLaunch',
    'client.campaign.validate',
    'client.campaignContact.get',
    'client.campaignContact.list',
    'client.campaignContact.stop',
    'client.contact.backfillAnalysisData',
    'client.contact.create',
    'client.contact.createImport',
    'client.contact.delete',
    'client.contact.get',
    'client.contact.getBackfillJobStatus',
    'client.contact.getByPhone',
    'client.contact.list',
    'client.contact.listConversations',
    'client.contact.update',
    'client.contact.uploadImportFile',
    'client.app.create',
    'client.app.delete',
    'client.app.get',
    'client.app.getToolSchema',
    'client.app.list',
    'client.app.listTemplates',
    'client.app.listUsages',
    'client.app.testAuth',
    'client.app.update',
    'client.crm.getConfig',
    'client.crm.getSchema',
    'client.crm.getSyncJobStatus',
    'client.crm.runSyncJob',
    'client.crm.updateConfig',
  ],
  { threshold: 1, shouldSort: true },
);

function getMethodSuggestions(fullyQualifiedMethodName: string): string[] {
  return fuse
    .search(fullyQualifiedMethodName)
    .map(({ item }) => item)
    .slice(0, 5);
}

const proxyToObj = new WeakMap<any, any>();
const objToProxy = new WeakMap<any, any>();

type ClientProxyConfig = {
  path: string[];
  isBelievedBad?: boolean;
};

function makeSdkProxy<T extends object>(obj: T, { path, isBelievedBad = false }: ClientProxyConfig): T {
  let proxy: T = objToProxy.get(obj);

  if (!proxy) {
    proxy = new Proxy(obj, {
      get(target, prop, receiver) {
        const propPath = [...path, String(prop)];
        const value = Reflect.get(target, prop, receiver);

        if (isBelievedBad || (!(prop in target) && value === undefined)) {
          // If we're accessing a path that doesn't exist, it will probably eventually error.
          // Let's proxy it and mark it bad so that we can control the error message.
          // We proxy an empty class so that an invocation or construction attempt is possible.
          return makeSdkProxy(class {}, { path: propPath, isBelievedBad: true });
        }

        if (value !== null && (typeof value === 'object' || typeof value === 'function')) {
          return makeSdkProxy(value, { path: propPath, isBelievedBad });
        }

        return value;
      },

      apply(target, thisArg, args) {
        if (isBelievedBad || typeof target !== 'function') {
          const fullyQualifiedMethodName = path.join('.');
          const suggestions = getMethodSuggestions(fullyQualifiedMethodName);
          throw new Error(
            `${fullyQualifiedMethodName} is not a function. Did you mean: ${suggestions.join(', ')}`,
          );
        }

        return Reflect.apply(target, proxyToObj.get(thisArg) ?? thisArg, args);
      },

      construct(target, args, newTarget) {
        if (isBelievedBad || typeof target !== 'function') {
          const fullyQualifiedMethodName = path.join('.');
          const suggestions = getMethodSuggestions(fullyQualifiedMethodName);
          throw new Error(
            `${fullyQualifiedMethodName} is not a constructor. Did you mean: ${suggestions.join(', ')}`,
          );
        }

        return Reflect.construct(target, args, newTarget);
      },
    });

    objToProxy.set(obj, proxy);
    proxyToObj.set(proxy, obj);
  }

  return proxy;
}

function parseError(code: string, error: unknown): string | undefined {
  if (!(error instanceof Error)) return;
  const cause = error.cause instanceof Error ? `: ${error.cause.message}` : '';
  const message = error.name ? `${error.name}: ${error.message}${cause}` : `${error.message}${cause}`;
  try {
    // Deno uses V8; the first "<anonymous>:LINE:COLUMN" is the top of stack.
    const lineNumber = error.stack?.match(/<anonymous>:([0-9]+):[0-9]+/)?.[1];
    // -1 for the zero-based indexing
    const line =
      lineNumber &&
      code
        .split('\n')
        .at(parseInt(lineNumber, 10) - 1)
        ?.trim();
    return line ? `${message}\n  at line ${lineNumber}\n    ${line}` : message;
  } catch {
    return message;
  }
}

const fetch = async (req: Request): Promise<Response> => {
  const { opts, code } = (await req.json()) as { opts: ClientOptions; code: string };

  const runFunctionSource = code ? getRunFunctionSource(code) : null;
  if (!runFunctionSource) {
    const message =
      code ?
        'The code is missing a top-level `run` function.'
      : 'The code argument is missing. Provide one containing a top-level `run` function.';
    return Response.json(
      {
        is_error: true,
        result: `${message} Write code within this template:\n\n\`\`\`\nasync function run(client) {\n  // Fill this out\n}\n\`\`\``,
        log_lines: [],
        err_lines: [],
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  }

  const diagnostics = getTSDiagnostics(code);
  if (diagnostics.length > 0) {
    return Response.json(
      {
        is_error: true,
        result: `The code contains TypeScript diagnostics:\n${diagnostics.join('\n')}`,
        log_lines: [],
        err_lines: [],
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  }

  const client = new Retell({
    ...opts,
  });

  const log_lines: string[] = [];
  const err_lines: string[] = [];
  const originalConsole = globalThis.console;
  globalThis.console = {
    ...originalConsole,
    log: (...args: unknown[]) => {
      log_lines.push(util.format(...args));
    },
    error: (...args: unknown[]) => {
      err_lines.push(util.format(...args));
    },
  };
  try {
    let run_ = async (client: any) => {};
    run_ = (await tseval(`${code}\nexport default run;`)).default;
    const result = await run_(makeSdkProxy(client, { path: ['client'] }));
    return Response.json({
      is_error: false,
      result,
      log_lines,
      err_lines,
    } satisfies WorkerOutput);
  } catch (e) {
    return Response.json(
      {
        is_error: true,
        result: parseError(code, e),
        log_lines,
        err_lines,
      } satisfies WorkerOutput,
      { status: 400, statusText: 'Code execution error' },
    );
  } finally {
    globalThis.console = originalConsole;
  }
};

export default { fetch };
