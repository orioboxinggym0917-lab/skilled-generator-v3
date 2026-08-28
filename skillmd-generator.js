function generateSkillMd({name, description, disableModelInvocation, argumentHint, allowedTools, license}) {
    let frontmatter = `name: ${name}\ndescription: ${description}`

    if (disableModelInvocation) {
        frontmatter += `\ndisable-model-invocation: true`
    }
    if (argumentHint) {
        frontmatter += `\nargument-hint: ${argumentHint}`
    }
    if (allowedTools) {
        frontmatter += `\nallowed-tools: ${allowedTools}`
    }
    if (license) {
        frontmatter += `\nlicense: ${license}`
    }

    return `---
${frontmatter}
---

# ${name}

${description}
`
}

module.exports = generateSkillMd