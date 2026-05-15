CREATE TABLE `agentPassports` (
	`id` varchar(64) NOT NULL,
	`agentId` varchar(64) NOT NULL,
	`passportHash` varchar(256) NOT NULL,
	`capabilities` json NOT NULL,
	`dataAccess` json NOT NULL,
	`approvedBy` varchar(255),
	`approvalDate` timestamp,
	`immutable` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `agentPassports_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `agents` (
	`id` varchar(64) NOT NULL,
	`name` varchar(255) NOT NULL,
	`owner` varchar(255) NOT NULL,
	`description` text,
	`framework` varchar(64),
	`status` enum('active','suspended','archived') NOT NULL DEFAULT 'active',
	`riskScore` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `agents_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `approvalPolicies` (
	`id` varchar(64) NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`policyRules` json NOT NULL,
	`enforcement` enum('block','alert','require_approval') DEFAULT 'require_approval',
	`active` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `approvalPolicies_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `approvalRequests` (
	`id` varchar(64) NOT NULL,
	`agentId` varchar(64) NOT NULL,
	`requestType` enum('agent_creation','permission_change','action_execution','data_access') NOT NULL,
	`status` enum('pending','approved','rejected','escalated') NOT NULL DEFAULT 'pending',
	`requestData` json NOT NULL,
	`riskLevel` enum('low','medium','high','critical') DEFAULT 'medium',
	`requiredApprovals` int DEFAULT 1,
	`currentApprovals` int DEFAULT 0,
	`slaDueDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `approvalRequests_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `approvalRules` (
	`id` varchar(64) NOT NULL,
	`name` varchar(255) NOT NULL,
	`description` text,
	`conditions` json NOT NULL,
	`requiredApprovals` int DEFAULT 1,
	`approverRole` varchar(64),
	`active` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `approvalRules_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `approvals` (
	`id` varchar(64) NOT NULL,
	`requestId` varchar(64) NOT NULL,
	`approver` varchar(255) NOT NULL,
	`decision` enum('approved','rejected','pending') NOT NULL DEFAULT 'pending',
	`reason` text,
	`approvedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `approvals_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `auditLogs` (
	`id` varchar(64) NOT NULL,
	`agentId` varchar(64),
	`requestId` varchar(64),
	`actor` varchar(255) NOT NULL,
	`action` varchar(255) NOT NULL,
	`oldValues` json,
	`newValues` json,
	`previousHash` varchar(256),
	`currentHash` varchar(256) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `auditLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `costTracking` (
	`id` varchar(64) NOT NULL,
	`agentId` varchar(64) NOT NULL,
	`provider` varchar(64),
	`costAmount` decimal(10,4) NOT NULL,
	`tokensUsed` int,
	`executionsCount` int DEFAULT 1,
	`month` varchar(7),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `costTracking_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `escalationPaths` (
	`id` varchar(64) NOT NULL,
	`name` varchar(255) NOT NULL,
	`levels` json NOT NULL,
	`active` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `escalationPaths_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `escalations` (
	`id` varchar(64) NOT NULL,
	`requestId` varchar(64) NOT NULL,
	`escalationPathId` varchar(64) NOT NULL,
	`currentLevel` int DEFAULT 0,
	`escalatedTo` varchar(255) NOT NULL,
	`reason` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `escalations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `policyViolations` (
	`id` varchar(64) NOT NULL,
	`agentId` varchar(64) NOT NULL,
	`policyId` varchar(64) NOT NULL,
	`violationType` varchar(255) NOT NULL,
	`severity` enum('low','medium','high','critical') DEFAULT 'medium',
	`details` json,
	`resolved` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `policyViolations_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`openId` varchar(64) NOT NULL,
	`name` text,
	`email` varchar(320),
	`loginMethod` varchar(64),
	`role` enum('user','admin') NOT NULL DEFAULT 'user',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`lastSignedIn` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_openId_unique` UNIQUE(`openId`)
);
--> statement-breakpoint
CREATE TABLE `webhookLogs` (
	`id` varchar(64) NOT NULL,
	`webhookId` varchar(64) NOT NULL,
	`event` varchar(255) NOT NULL,
	`payload` json,
	`response` json,
	`status` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `webhookLogs_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `webhooks` (
	`id` varchar(64) NOT NULL,
	`agentId` varchar(64) NOT NULL,
	`url` varchar(512) NOT NULL,
	`events` json NOT NULL,
	`active` boolean DEFAULT true,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `webhooks_id` PRIMARY KEY(`id`)
);
