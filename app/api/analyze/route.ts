import { type NextRequest, NextResponse } from "next/server"

interface AnalysisIssue {
  line: number
  severity: "error" | "warning" | "info"
  message: string
  suggestion: string
  fixCode?: string // Added optional fix code for auto-fix functionality
}

interface AnalysisFix {
  line: number
  originalCode: string
  fixedCode: string
  description: string
}

function analyzeContract(code: string): { issues: AnalysisIssue[]; fixes: AnalysisFix[] } {
  const issues: AnalysisIssue[] = []
  const fixes: AnalysisFix[] = []
  const lines = code.split("\n")

  lines.forEach((line, index) => {
    const lineNumber = index + 1

    // Missing input validation
    if (line.includes("public fun") && line.includes("vector<u8>")) {
      if (!code.includes("assert!") && !code.includes("require!")) {
        issues.push({
          line: lineNumber,
          severity: "warning",
          message: "Missing input validation",
          suggestion: "Add validation checks for input parameters using assert! or require!",
          fixCode: `        assert!(!vector::is_empty(&name), 0x1); // Validate non-empty input`,
        })

        fixes.push({
          line: lineNumber + 1,
          originalCode: line,
          fixedCode: `${line}\n        assert!(!vector::is_empty(&name), 0x1); // Validate non-empty input`,
          description: "Added input validation check",
        })
      }
    }

    // Potential reentrancy
    if (line.includes("transfer::") && line.includes("public fun")) {
      issues.push({
        line: lineNumber,
        severity: "info",
        message: "External call detected",
        suggestion: "Ensure state changes occur before external calls to prevent reentrancy",
        fixCode: `        // TODO: Move state changes before this transfer call`,
      })
    }

    // Hardcoded addresses
    if (line.includes("0x") && line.match(/0x[0-9a-fA-F]{1,}/)) {
      issues.push({
        line: lineNumber,
        severity: "warning",
        message: "Hardcoded address detected",
        suggestion: "Consider using named constants or configuration for addresses",
        fixCode: `    const ADMIN_ADDRESS: address = @0x1; // Use named constant instead`,
      })
    }

    // Missing access control
    if (line.includes("public fun mint") || line.includes("public fun create")) {
      if (!code.includes("capability") && !code.includes("admin")) {
        issues.push({
          line: lineNumber,
          severity: "error",
          message: "Missing access control for sensitive function",
          suggestion: "Add admin capability or role-based access control for sensitive functions",
          fixCode: `        assert!(tx_context::sender(ctx) == ADMIN_ADDRESS, 0x2); // Add admin check`,
        })
      }
    }

    // Gas optimization opportunities
    if (line.includes("vector::") && line.includes("push_back")) {
      issues.push({
        line: lineNumber,
        severity: "info",
        message: "Consider gas optimization",
        suggestion: "Use vector::append for multiple elements or pre-allocate vector capacity",
        fixCode: `        let mut items = vector::empty_with_capacity(expected_size);`,
      })
    }

    // Missing error codes
    if (line.includes("assert!") && !line.match(/0x[0-9a-fA-F]+/)) {
      issues.push({
        line: lineNumber,
        severity: "warning",
        message: "Missing error code in assertion",
        suggestion: "Add specific error codes for better debugging",
        fixCode: line.replace("assert!", "assert!") + " // Add error code like 0x1",
      })
    }

    // Unused imports
    if (line.includes("use ") && line.includes("::")) {
      const importName = line.split("::").pop()?.replace(";", "").trim()
      if (importName && !code.includes(importName + "(") && !code.includes(importName + "::")) {
        issues.push({
          line: lineNumber,
          severity: "info",
          message: "Potentially unused import",
          suggestion: "Remove unused imports to reduce compilation time",
          fixCode: `// ${line} // Removed unused import`,
        })
      }
    }
  })

  // Add some general best practice suggestions
  if (!code.includes("/// ") && !code.includes("/**")) {
    issues.push({
      line: 1,
      severity: "info",
      message: "Missing documentation",
      suggestion: "Add documentation comments for better code maintainability",
      fixCode: `/// This module implements a smart contract for...\n/// \n/// # Examples\n/// \n/// // Usage example here\n/// \n`,
    })
  }

  if (!code.includes("test")) {
    issues.push({
      line: lines.length,
      severity: "info",
      message: "No tests found",
      suggestion: "Add unit tests to ensure contract reliability",
      fixCode: `\n    #[test]\n    public fun test_basic_functionality() {\n        // Add test cases here\n    }`,
    })
  }

  return { issues, fixes }
}

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json()

    if (!code || typeof code !== "string") {
      return NextResponse.json({ error: "Invalid code provided" }, { status: 400 })
    }

    // Simulate analysis delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const { issues, fixes } = analyzeContract(code)

    return NextResponse.json({
      success: true,
      issues,
      fixes, // Added fixes to response
      summary: {
        total: issues.length,
        errors: issues.filter((i) => i.severity === "error").length,
        warnings: issues.filter((i) => i.severity === "warning").length,
        info: issues.filter((i) => i.severity === "info").length,
      },
      securityScore: Math.max(
        0,
        100 -
          issues.filter((i) => i.severity === "error").length * 20 -
          issues.filter((i) => i.severity === "warning").length * 10,
      ),
      gasOptimizations: issues.filter((i) => i.message.includes("gas") || i.message.includes("optimization")).length,
    })
  } catch (error) {
    console.error("Analysis error:", error)
    return NextResponse.json({ error: "Analysis failed" }, { status: 500 })
  }
}
