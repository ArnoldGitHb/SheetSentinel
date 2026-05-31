from app.agent.sheet_sentinel import SheetSentinel

if __name__ == "__main__":
    agent = SheetSentinel()

    file = "data/transactions.xlsx"

    issues, actions = agent.run(file)

    print("\n📊 ISSUES FOUND:")
    for i in issues:
        print("-", i)

    print("\n⚡ ACTIONS TAKEN:")
    for a in actions:
        print("-", a)

    print("\n✅ Cleaned file saved in data/cleaned_transactions.xlsx")