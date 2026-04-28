"""
AI Insights Generation Module
"""

import os
from typing import Dict, Optional


def generate_ai_insights(
    fairness_results: Dict,
    sensitive_attribute: str,
    target_column: str,
    api_key: Optional[str] = None
) -> Dict:
    """
    Generate AI-powered insights about bias
    
    Args:
        fairness_results: Fairness metrics results
        sensitive_attribute: Sensitive attribute
        target_column: Target column
        api_key: Optional API key for LLM (Gemini or OpenAI)
        
    Returns:
        Dict: AI insights
    """
    # Try to use API if available
    if api_key and os.getenv('USE_LLM_API', 'false').lower() == 'true':
        try:
            return generate_llm_insights(fairness_results, sensitive_attribute, target_column, api_key)
        except Exception as e:
            print(f"LLM API failed, falling back to rule-based: {e}")
    
    # Fallback to rule-based insights
    return generate_rule_based_insights(fairness_results, sensitive_attribute, target_column)


def generate_rule_based_insights(
    fairness_results: Dict,
    sensitive_attribute: str,
    target_column: str
) -> Dict:
    """
    Generate rule-based insights (fallback when no API available)
    
    Args:
        fairness_results: Fairness metrics results
        sensitive_attribute: Sensitive attribute
        target_column: Target column
        
    Returns:
        Dict: AI insights
    """
    disparate_impact = fairness_results['disparate_impact']
    demographic_parity_diff = fairness_results['demographic_parity_diff']
    bias_score = fairness_results['bias_score']
    bias_level = fairness_results['bias_level']
    group_metrics = fairness_results['group_metrics']
    
    # Determine primary issue
    if disparate_impact < 0.8:
        problem = "Disparate Impact Violation Detected"
        
        rates_str = ', '.join([f"{g['group']}: {g['selection_rate']*100:.1f}%" for g in group_metrics])
        
        explanation = (
            f"The selection rate ratio between groups is {disparate_impact*100:.1f}%, which fails the "
            f"EEOC 80% Rule (legal threshold: ≥80%). Group selection rates: {rates_str}. "
            f"This indicates systematic disadvantage for the {min(group_metrics, key=lambda x: x['selection_rate'])['group']} group."
        )
        
        suggested_fix = (
            "Apply SMOTE (Synthetic Minority Over-sampling Technique) to balance representation, "
            "or use Reweighing to adjust instance weights. Consider threshold optimization to "
            "equalize selection rates across groups while maintaining predictive accuracy. "
            "Review features correlated with the sensitive attribute and consider removing proxy variables."
        )
        
        confidence = 0.92
        
    elif demographic_parity_diff > 0.1:
        problem = "Demographic Parity Gap Detected"
        
        explanation = (
            f"The selection rate difference between groups is {demographic_parity_diff*100:.1f} percentage points, "
            f"exceeding the recommended 10% threshold. This suggests potential indirect discrimination through "
            f"the {target_column} decision process. While not in severe EEOC violation, this gap indicates "
            f"unequal treatment that may compound over time."
        )
        
        suggested_fix = (
            "Implement preprocessing techniques like reweighing or disparate impact remover. "
            "Review features correlated with the sensitive attribute and consider removing proxy variables. "
            "Use calibrated classifiers with group-specific thresholds. Consider fairness-aware "
            "machine learning techniques during model training."
        )
        
        confidence = 0.85
        
    elif bias_level == 'Moderate':
        problem = "Moderate Bias Detected"
        
        explanation = (
            f"While not in severe violation, the system shows measurable bias (score: {bias_score}/100). "
            f"The {sensitive_attribute} attribute influences outcomes more than expected in a fair system. "
            f"This may indicate subtle correlations or feature interactions that disadvantage certain groups. "
            f"Disparate impact: {disparate_impact*100:.1f}%, demographic parity gap: {demographic_parity_diff*100:.1f}pp."
        )
        
        suggested_fix = (
            "Perform feature importance analysis to identify proxy variables. "
            "Apply fairness-aware machine learning techniques. Monitor ongoing performance with regular bias audits. "
            "Consider adversarial debiasing during model training. Implement continuous fairness testing in production."
        )
        
        confidence = 0.78
        
    else:
        problem = "System Appears Fair"
        
        explanation = (
            f"The fairness metrics are within acceptable thresholds. Disparate impact ratio: {disparate_impact*100:.1f}% "
            f"(≥80% required), demographic parity difference: {demographic_parity_diff*100:.1f}pp (<10pp recommended). "
            f"Bias score: {bias_score}/100 (Fair classification). Current metrics suggest equitable treatment "
            f"across {len(group_metrics)} groups."
        )
        
        suggested_fix = (
            "Continue monitoring fairness metrics in production. Implement continuous auditing pipelines. "
            "Document fairness testing procedures for compliance (EEOC, EU AI Act, NYC LL144). "
            "Consider expanding fairness assessment to additional protected attributes. "
            "Maintain regular bias audits (quarterly recommended) to detect drift."
        )
        
        confidence = 0.88
    
    # Technical details
    technical_details = [
        {
            'metric': 'Disparate Impact Ratio',
            'value': disparate_impact * 100,
            'threshold': 80,
            'status': 'pass' if disparate_impact >= 0.8 else 'fail'
        },
        {
            'metric': 'Demographic Parity Difference',
            'value': demographic_parity_diff * 100,
            'threshold': 10,
            'status': 'pass' if demographic_parity_diff < 0.1 else ('warning' if demographic_parity_diff < 0.2 else 'fail')
        },
        {
            'metric': 'Bias Score',
            'value': bias_score,
            'threshold': 50,
            'status': 'pass' if bias_score < 20 else ('warning' if bias_score < 50 else 'fail')
        }
    ]
    
    return {
        'problem': problem,
        'explanation': explanation,
        'suggested_fix': suggested_fix,
        'confidence': confidence,
        'technical_details': technical_details,
        'method': 'rule_based'
    }


def generate_llm_insights(
    fairness_results: Dict,
    sensitive_attribute: str,
    target_column: str,
    api_key: str
) -> Dict:
    """
    Generate insights using LLM API (Gemini or OpenAI)
    
    Args:
        fairness_results: Fairness metrics results
        sensitive_attribute: Sensitive attribute
        target_column: Target column
        api_key: API key
        
    Returns:
        Dict: AI insights
    """
    try:
        # Try Google Gemini first
        import google.generativeai as genai
        
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-pro')
        
        prompt = create_prompt(fairness_results, sensitive_attribute, target_column)
        response = model.generate_content(prompt)
        
        return parse_llm_response(response.text, fairness_results)
        
    except ImportError:
        # Try OpenAI
        try:
            import openai
            
            openai.api_key = api_key
            
            prompt = create_prompt(fairness_results, sensitive_attribute, target_column)
            
            response = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are a fairness expert analyzing AI bias."},
                    {"role": "user", "content": prompt}
                ]
            )
            
            return parse_llm_response(response.choices[0].message.content, fairness_results)
            
        except ImportError:
            # Fall back to rule-based
            return generate_rule_based_insights(fairness_results, sensitive_attribute, target_column)


def create_prompt(fairness_results: Dict, sensitive_attribute: str, target_column: str) -> str:
    """
    Create prompt for LLM
    
    Args:
        fairness_results: Fairness metrics
        sensitive_attribute: Sensitive attribute
        target_column: Target column
        
    Returns:
        str: Prompt text
    """
    group_stats = '\n'.join([
        f"- {g['group']}: {g['selected']}/{g['total']} selected ({g['selection_rate']*100:.1f}%)"
        for g in fairness_results['group_metrics']
    ])
    
    prompt = f"""
Analyze this fairness assessment for potential bias:

Dataset Context:
- Target outcome: {target_column}
- Protected attribute: {sensitive_attribute}

Fairness Metrics:
- Disparate Impact: {fairness_results['disparate_impact']*100:.1f}% (EEOC threshold: ≥80%)
- Demographic Parity Gap: {fairness_results['demographic_parity_diff']*100:.1f}pp (target: <10pp)
- Bias Score: {fairness_results['bias_score']}/100 ({fairness_results['bias_level']})

Group Statistics:
{group_stats}

Provide:
1. Problem identification (one sentence)
2. Detailed explanation (2-3 sentences)
3. Specific mitigation recommendations (2-3 techniques)
4. Confidence score (0-1)

Focus on EEOC, EU AI Act, and NYC LL144 compliance.
"""
    
    return prompt


def parse_llm_response(response_text: str, fairness_results: Dict) -> Dict:
    """
    Parse LLM response into structured insights
    
    Args:
        response_text: LLM response
        fairness_results: Original fairness results
        
    Returns:
        Dict: Structured insights
    """
    # Simple parsing - in production, use more robust parsing
    lines = response_text.strip().split('\n')
    
    problem = lines[0] if len(lines) > 0 else "Bias analysis completed"
    explanation = ' '.join(lines[1:3]) if len(lines) > 2 else response_text
    suggested_fix = ' '.join(lines[3:]) if len(lines) > 3 else "Review fairness metrics and consider mitigation strategies."
    
    # Extract confidence if mentioned
    confidence = 0.85  # Default
    for line in lines:
        if 'confidence' in line.lower():
            try:
                confidence = float(line.split(':')[-1].strip().replace('%', '')) / 100
            except:
                pass
    
    # Build technical details from metrics
    technical_details = [
        {
            'metric': 'Disparate Impact Ratio',
            'value': fairness_results['disparate_impact'] * 100,
            'threshold': 80,
            'status': 'pass' if fairness_results['disparate_impact'] >= 0.8 else 'fail'
        },
        {
            'metric': 'Demographic Parity Difference',
            'value': fairness_results['demographic_parity_diff'] * 100,
            'threshold': 10,
            'status': 'pass' if fairness_results['demographic_parity_diff'] < 0.1 else 'warning'
        },
        {
            'metric': 'Bias Score',
            'value': fairness_results['bias_score'],
            'threshold': 50,
            'status': 'pass' if fairness_results['bias_score'] < 20 else 'warning'
        }
    ]
    
    return {
        'problem': problem,
        'explanation': explanation,
        'suggested_fix': suggested_fix,
        'confidence': confidence,
        'technical_details': technical_details,
        'method': 'llm'
    }
